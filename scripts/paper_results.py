"""Rebuild the four experimental tables from camera-ready case records."""
import csv
import gzip
import hashlib
import json
import math
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data/camera-ready"
DATASETS = {"python": "bigcodebench-hard", "ocaml": "all_in_one_v2.4", "typescript": "humaneval-mbpp-ts"}
MODELS = ("codellama-7b", "deepseek-6.7b", "qwen2.5-coder-7b", "codellama-34b")
KEY = ("experiment", "language", "model", "method", "seed", "task_id")


EXPERIMENTS = {"table1": "main", "table2": "chopchop", "table5": "completeness", "table6": "ablation"}


def orders():
    with gzip.open(DATA / "task-order.json.gz", "rt") as stream:
        return json.load(stream)


def cases():
    with gzip.open(DATA / "cases.csv.gz", "rt", encoding="utf-8", newline="") as stream:
        yield from csv.DictReader(stream)


def dataset(language):
    path = ROOT / "data/paper/datasets" / (DATASETS[language] + ".json")
    return {r["task_id"]: r for r in json.loads(path.read_text()) if r.get("language", language) == language}


def programs():
    with gzip.open(DATA / "programs.jsonl.gz", "rt", encoding="utf-8") as stream:
        for line in stream:
            digest, code = json.loads(line)
            if hashlib.sha256(code.encode()).hexdigest() != digest:
                raise ValueError(f"Program digest mismatch for {digest}")
            yield digest, code


def total(rows, field):
    return sum(int(r[field]) for r in rows)


def comparison(rows, vanilla=None):
    counts = {(r["seed"], r["task_id"]): int(r["passed"]) for r in vanilla or rows}
    for r in rows:
        key = r["seed"], r["task_id"]
        if key not in counts:
            raise ValueError(f"Case outside vanilla population: {key}")
        counts[key] = int(r["passed"])
    timed = [r for r in rows if r["timed_tokens"]]
    tokens = total(timed, "timed_tokens")
    errors = total(rows, "target_error")
    if vanilla is not None:
        replaced = {(r["seed"], r["task_id"]) for r in rows}
        errors += sum(int(r["target_error"]) for r in vanilla if (r["seed"], r["task_id"]) not in replaced)
    first = rows[0]
    analysis = math.fsum(float(r["analysis_seconds"]) for r in timed) if first["experiment"] == "chopchop" else None
    passed = sum(counts.values())
    values = comparison_values(first["experiment"], first["language"], first["model"], errors, passed,
                               len(counts), tokens, math.fsum(float(r["timed_seconds"]) for r in timed), analysis)
    return values, passed


def comparison_values(experiment, language, model, errors, passed, population, tokens, seconds, analysis):
    # Table 3 prints this row to two places to distinguish TCG and GenCor.
    digits = 2 if (experiment, language, model) == ("main", "typescript", "codellama-7b") else 1
    values = dict(errors=errors, ms_per_token=round(1000 * seconds / tokens, 1) if tokens else None,
                  pass_pct=round(100 * passed / population, digits))
    if experiment == "chopchop":
        values["analysis_ms_per_token"] = round(1000 * analysis / tokens, 1) if tokens and analysis is not None else None
    return values


def relative(values, baseline, count, base_count):
    for key in tuple(values):
        after, before = (count, base_count) if key == "pass_pct" else (values[key], baseline[key])
        values[key + "_change_pct"] = round(100 * (after - before) / before, 1) if before and after is not None else None


def aggregate(rows):
    groups = defaultdict(list)
    for r in rows:
        groups[r["experiment"], r["language"], r["model"], r["method"]].append(r)
    result = {}
    for (experiment, lang, model, method), group in groups.items():
        if experiment in ("main", "chopchop"):
            baseline = groups["main", lang, model, "vanilla"] if experiment == "main" else None
            values, passed = comparison(group, baseline)
            reference_method = "vanilla" if baseline else "chopchop"
            if method != reference_method:
                reference, reference_passed = comparison(groups[experiment, lang, model, reference_method])
                relative(values, reference, passed, reference_passed)
            result["/".join((experiment, lang, model, method))] = values
    for lang in DATASETS:
        for method in (("gencor", "tcg") if lang == "typescript" else ("gencor",)):
            group = [r for m in MODELS for r in groups["completeness", lang, m, method]]
            kept = len(group) - total(group, "target_error")
            if not group:
                continue
            fr = total(group, "false_rejection")
            result[f"completeness/{lang}/{method}"] = dict(population=len(group), preserved=kept, false_rejections=fr,
                                                           preserved_pct=round(100 * kept / len(group), 1),
                                                           false_rejection_pct=round(100 * fr / len(group), 1))
    for model in MODELS:
        full = groups["ablation", "python", model, "gencor"]
        immediate = groups["ablation", "python", model, "policyB"]
        unfrozen = groups["ablation", "python", model, "freeze-off"]
        if full and immediate:
            metrics = dict(gencor_errors=total(full, "target_error"), policyB_errors=total(immediate, "target_error"))
            if unfrozen:
                metrics["gencor_timeouts"] = sum(r["timeout"] == "1" for r in full if r["seed"] == "0")
                metrics["freeze_off_timeouts"] = sum(r["timeout"] == "1" for r in unfrozen)
            result[f"ablation/python/{model}"] = metrics
    return dict(sorted(result.items()))


def check(rows, tables):
    expected = json.loads((DATA / "paper-values.json").read_text())
    if tables != expected:
        keys = sorted(k for k in set(expected) | set(tables) if tables.get(k) != expected.get(k))
        raise ValueError("\n".join(f"{k}: computed {tables.get(k)}, paper {expected.get(k)}" for k in keys))
    keys = {tuple(r[k] for k in KEY) for r in rows}
    if len(keys) != len(rows):
        raise ValueError("Duplicate experimental case")
    for lang in DATASETS:
        tasks = set(dataset(lang))
        for model in MODELS:
            for seed in range(5):
                cohort = {k[-1] for k in keys if k[:5] == ("main",lang,model,"vanilla",str(seed))}
                if cohort != tasks:
                    raise ValueError(f"Incomplete vanilla population for {lang}/{model}/{seed}")
    referenced = {r["program_sha256"] for r in rows if r["program_sha256"]}
    stored = {digest for digest, _ in programs()}
    if referenced != stored:
        raise ValueError("Missing or unreferenced programs in the archive")
    return len(stored)


def profile_results():
    with gzip.open(DATA / "profiling.csv.gz", "rt") as stream:
        rows = [r for r in csv.DictReader(stream) if r["is_timeout"] == "False"]
    groups = defaultdict(dict)
    for r in rows:
        groups[r["experiment"], r["language"], r["model"], r["method"]][r["seed"], r["task_id"]] = r

    def metrics(part):
        def summed(field):
            return math.fsum(float(r[field] or 0) for r in part)
        tokens = summed("decoded")
        time = summed("total_time")
        call_fields = ("type_api_count", "tagcor_lsp_used", "ummac_module_status_check", "ummac_member_names_check")
        time_fields = ("type_api_time", "tagcor_lsp_time", "ummac_module_status_time", "ummac_member_names_time")
        return sum(summed(k) for k in call_fields) / tokens, sum(summed(k) for k in time_fields) * 100 / time, time * 1000 / tokens

    result = {}
    for model in MODELS:
        for lang in DATASETS:
            calls, share, _ = metrics(groups["main", lang, model, "gencor"].values())
            result[f"analyzer/{lang}/{model}"] = dict(calls_per_token=round(calls, 1 if lang == "typescript" else 2),
                                                       time_share_pct=round(share))
        on = groups["ablation", "python", model, "gencor"]
        off = groups["ablation", "python", model, "freeze-off"]
        paired = sorted(on.keys() & off.keys())
        before, _, before_ms = metrics([on[k] for k in paired])
        after, _, after_ms = metrics([off[k] for k in paired])
        result[f"freeze/python/{model}"] = dict(paired=len(paired), calls_per_token_ratio=round(after/before, 2),
                                                ms_per_token_ratio=round(after_ms/before_ms, 2))
    return result
