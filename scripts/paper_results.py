"""Rebuild the four experimental tables from recorded case measurements."""
import csv
import hashlib
import json
import math
from collections import defaultdict
from functools import lru_cache
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data/paper"
DATASETS = {"python": "bigcodebench-hard", "ocaml": "all_in_one_v2.4", "typescript": "humaneval-mbpp-ts"}
MODELS = ("codellama-7b", "deepseek-6.7b", "qwen2.5-coder-7b", "codellama-34b")
KEY = ("experiment", "language", "model", "method", "seed", "task_id")


EXPERIMENTS = {"table3": "main", "table4": "chopchop", "table5": "completeness", "table6": "ablation"}


@lru_cache(maxsize=1)
def verify_inventory(data):
    manifest = json.loads((data / "manifest.json").read_text())
    expected = manifest.get("checksums_sha256")
    if expected is None:
        return  # Reviewed manifests and newly generated runs have no inventory digest.
    checksums = (data / "checksums.sha256").read_bytes()
    if hashlib.sha256(checksums).hexdigest() != expected:
        raise ValueError(f"Checksum inventory differs from manifest: {data}")
    for line in checksums.decode().splitlines():
        digest, name = line.split("  ", 1)
        if hashlib.sha256((data / name).read_bytes()).hexdigest() != digest:
            raise ValueError(f"Experiment data checksum mismatch: {name}")


def observations(directory):
    path = directory / "observations.csv"
    if not path.is_file():
        return {}
    result = {}
    with path.open(encoding="utf-8", newline="") as stream:
        for row in csv.DictReader(stream):
            task = row["task_id"]
            if task in result:
                raise ValueError(f"Duplicate observation for {task}: {path}")
            result[task] = row
    return result


def cases():
    verify_inventory(DATA)
    for run in json.loads((DATA / "manifest.json").read_text())["runs"]:
        directory = DATA / run["destination"]
        rows = observations(directory)
        tasks = ((DATA / run["case_list"]).read_text().splitlines() if "case_list" in run
                 else list(dataset(run["language"])))
        if list(rows) != tasks:
            raise ValueError(f"Observations differ from the run's task list: {directory}")
        yield from rows.values()


def dataset(language):
    path = DATA / "datasets" / (DATASETS[language] + ".json")
    return {r["task_id"]: r for r in json.loads(path.read_text()) if r.get("language", language) == language}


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


def profile_results():
    groups = defaultdict(dict)
    manifest = json.loads((DATA / "manifest.json").read_text())
    for run in manifest["runs"]:
        if run["table"] not in ("table3", "table6") or run["method"] not in ("gencor", "freeze-off"):
            continue
        directory = DATA / run["destination"]
        for row in observations(directory).values():
            if row["program_sha256"]:
                meta = json.loads((directory / (row["task_id"] + ".json")).read_text())
                if meta["is_timeout"] is False:
                    key = row["experiment"], row["language"], row["model"], row["method"]
                    groups[key][row["seed"], row["task_id"]] = meta

    def metrics(part):
        def summed(field):
            return math.fsum(float(r.get(field) or 0) for r in part)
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
