#!/usr/bin/env python3
"""Produce the paper tables from archived observations or native experiment outputs."""
import argparse
import csv
from collections import defaultdict
from contextlib import contextmanager, nullcontext
import hashlib
import json
import math
import os
import shlex
import subprocess
import sys
import tempfile
from pathlib import Path

import paper_results

ROOT = Path(__file__).resolve().parents[1]
MODELS = {
    "codellama/CodeLlama-7b-Instruct-hf": ("CodeLlama 7B", "codellama-7b"),
    "deepseek-ai/deepseek-coder-6.7b-instruct": ("DS Coder 6.7B", "deepseek-6.7b"),
    "Qwen/Qwen2.5-Coder-7B-Instruct": ("Qwen2.5 7B", "qwen2.5-coder-7b"),
    "codellama/CodeLlama-34b-Instruct-hf": ("CodeLlama 34B", "codellama-34b"),
}
DATASETS = {"python": "bigcodebench-hard", "ocaml": "all_in_one_v2.4",
            "typescript": "humaneval-mbpp-ts"}
EXTENSIONS = {"python": ".py", "ocaml": ".ml", "typescript": ".ts"}
METHODS = {"vanilla": "Vanilla", "repair": "ReSample", "mundler": "TCG",
           "gencor": "GenCor", "chopchop": "ChopChop", "gencor_type": "GenCor"}
MODEL_IDS = {values[1]: model for model, values in MODELS.items()}


def add_selection_arguments(parser, published=False):
    parser.add_argument("--models", nargs="+", choices=list(MODEL_IDS), default=list(MODEL_IDS),
                        help="Models to include (default: all four paper models)")
    parser.add_argument("--seeds", nargs="+", type=int, choices=range(5), default=list(range(5)),
                        help="Generation seeds to include (default: 0 1 2 3 4)")
    choices = list(paper_results.EXPERIMENTS) if published else ["table3", "table4"]
    parser.add_argument("--tables", nargs="+", choices=choices, default=None if published else choices,
                        help="Tables to include, numbered as in the paper")


def selected_groups(tables, languages):
    return [(table, language) for table in dict.fromkeys(tables)
            for language in dict.fromkeys(languages)
            if table in ("table3", "table5") or (table == "table4" and language == "typescript")
            or (table == "table6" and language == "python")]


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def case_ids(path):
    ids = path.read_text(encoding="utf-8").splitlines()
    ids = [x.strip() for x in ids if x.strip()]
    if len(ids) != len(set(ids)):
        raise ValueError(f"Duplicate task IDs: {path}")
    return ids


# Only used when reading previously saved experiment data and grading summaries.
PREVIOUS_TABLE_IDS = {"table1": "table3", "table2": "table4"}


def task_list(data, table, language, model, seed, method=None):
    root = data / "case-lists" / table
    if not root.is_dir():
        for old, current in PREVIOUS_TABLE_IDS.items():
            if table == current and (data / "case-lists" / old).is_dir():
                root = data / "case-lists" / old
                break
    if table == "table4":
        return root / "tasks.txt"
    folder = root / language / MODELS[model][1]
    if table in ("table5", "table6"):
        folder = folder / method
    return folder / f"seed-{seed}.txt"


def experiment_methods(table, language, seed):
    if table == "table5":
        return ["gencor", "mundler"] if language == "typescript" else ["gencor"]
    if table == "table6":
        return ["gencor", "policyB", "freeze-off"] if seed == 0 else ["gencor", "policyB"]
    if table == "table4":
        return ["chopchop", "gencor_type"]
    return ["vanilla", "mundler" if language == "typescript" else "repair", "gencor"]


def load_runs(data):
    paper_results.verify_inventory(data)
    runs = {}
    for run in read_json(data / "manifest.json")["runs"]:
        directory = data / run["destination"]
        config = read_json(directory / "config.json")
        # Read the actual run configuration, not an alias guessed from a filename.
        model = config["model"]
        if model not in MODELS or config["seed"] != run["seed"]:
            raise ValueError(f"Unexpected model/seed: {directory}")
        table = PREVIOUS_TABLE_IDS.get(run["table"], run["table"])
        key = (table, run["language"], model, run["seed"], run["method"])
        if key in runs:
            raise ValueError(f"Duplicate run: {key}")
        runs[key] = directory
    return runs


def case_metadata(code, observation=None):
    metadata = code.with_suffix(".json")
    if metadata.is_file():
        result = read_json(metadata)
        if observation is not None:
            result["archived_observation"] = observation
        return result
    if observation is not None and not observation["program_sha256"]:
        return {"archived_observation": observation}
    if not code.exists() and code.with_name(code.stem + "_error.txt").is_file():
        return {"crashed": True}
    raise FileNotFoundError(metadata)


def generation_timed_out(meta):
    row = meta.get("archived_observation", {})
    return bool(meta.get("is_timeout") or row.get("timeout") == "1"
                or row.get("grade_skip") == "generation_timeout")


def recorded_exception(code, meta):
    if code.is_file():
        return False
    archived = meta.get("archived_observation", {})
    if ((archived.get("grade_skip") == "generation_exception" and not archived["program_sha256"])
            or code.with_name(code.stem + "_error.txt").is_file()):
        return True
    raise FileNotFoundError(code)


def token_count(meta, code, signature, model, tokenizers, repair=False):
    if meta.get("decoded") is None:
        if model not in tokenizers:
            from transformers import AutoTokenizer
            print(f"tokenizer: {model}", file=sys.stderr, flush=True)
            tokenizers[model] = AutoTokenizer.from_pretrained(model)
        tokenizer = tokenizers[model]
        # Keep the whole generated code, including its fixed signature. Saved
        # prompt metadata is removed when the TypeScript result is loaded.
        # Identical special-token settings on both terms cancel BOS/EOS additions.
        count = (len(tokenizer.encode(code.strip(), add_special_tokens=False))
                 - len(tokenizer.encode(signature, add_special_tokens=False)) + 1)
    elif repair:
        # ReSample's total_time includes all attempts; the denominator is the
        # final output's tokens, not the sum of rejected attempts' tokens.
        count = meta["decoded_at_turn"][str(meta["turns"])]
    else:
        count = meta["decoded"]
    if isinstance(count, bool) or not isinstance(count, int) or count < 0:
        raise ValueError(f"Invalid token count: {count}")
    return count


@contextmanager
def offline_typescript_compiler():
    from lsp.TypeScriptCompilerAPI import TypeScriptCompilerAPI
    from lsp.runtime import backend_path

    # Some generated casts exceed Node's default stack during offline checking.
    with tempfile.TemporaryDirectory(prefix="gencor-offline-ts-") as temporary:
        wrapper = Path(temporary) / "node"
        wrapper.write_text("#!/bin/sh\nexec " + shlex.quote(backend_path("node")) + ' --stack-size=4096 "$@"\n')
        wrapper.chmod(0o700)
        previous = os.environ.get("GENCOR_NODE_PATH")
        os.environ["GENCOR_NODE_PATH"] = str(wrapper)
        try:
            compiler = TypeScriptCompilerAPI(root=temporary)
            try:
                yield compiler
            finally:
                compiler.close()
        finally:
            if previous is None:
                os.environ.pop("GENCOR_NODE_PATH", None)
            else:
                os.environ["GENCOR_NODE_PATH"] = previous


def target_error(meta, code, language, compiler):
    if language != "typescript":
        return any(meta[k] for k in ("is_uv", "is_synerr", "is_timeout"))
    if meta["is_timeout"]:
        return True
    generated = code.split("```", 1)[0]
    result = compiler.inspect(
        generated, offset=len(generated.encode("utf-16-le")) // 2,
        include_completions=False, include_symbols=False, skip_hole_probe=True,
    )
    diagnostics = result.get("diagnostics")
    # The bridge may turn a compiler failure into empty diagnostics plus error;
    # that fail-open generation response is not a successful offline grade.
    if result.get("error") or result.get("fatalError") or not isinstance(diagnostics, dict):
        raise ValueError(f"TypeScript inspection failed: {result.get('error', result)}")
    if not all(isinstance(diagnostics.get(k), list) for k in ("syntactic", "semantic")):
        raise ValueError(f"Incomplete TypeScript diagnostics: {diagnostics}")
    return any(d["category"] == "Error" for k in ("syntactic", "semantic")
               for d in diagnostics[k])


# These releases contain identical grading inputs and recorded measurements.
BUNDLED_MANIFEST_HASHES = {
    "e93891254514165c86cb3f380601707a44010de0fba57b821b57f630732163f6",
    "885e0c9297d855bb2728dc44c0cb2fb59df7a421003afc15ce1adf61837f493a",
    "28872b1c73898bd4c6a0c35b4addc0aef8d2d61bcd09eecbd3d1aa6bb62fd68b",
    "b74d934d16ac86c4f1c81b71ee4dffe9d644cdcd5b916bd8ed90a5b0a5c794fa",
}


def load_pass_results(paths, data, seeds=None, eval_seed=0):
    results = {}
    manifest = hashlib.sha256((data / "manifest.json").read_bytes()).hexdigest()
    accepted_hashes = BUNDLED_MANIFEST_HASHES if manifest in BUNDLED_MANIFEST_HASHES else {manifest}
    for path in paths:
        path = path.resolve()
        environment_path = path.parent / "environment.json"
        environment = read_json(environment_path)
        if environment["manifest_sha256"] not in accepted_hashes:
            raise ValueError(f"Grading used a different data manifest: {path}")
        language = environment["language"]
        if language == "python" and environment.get("eval_seed", eval_seed) != eval_seed:
            raise ValueError(f"Grading used a different Python evaluation seed: {path}")
        selection = environment.get("selection", {})
        graded_seeds = selection.get("seeds", list(range(5)))
        if sorted(graded_seeds) != sorted(range(5) if seeds is None else seeds):
            raise ValueError(f"Grading used different generation seeds: {path}")
        if language == "typescript" and "compiler_helper_sha256" not in environment:
            raise ValueError(f"TypeScript results must include compiler and functional checks; regrade with paper-pass: {path}")
        summary = read_json(path)
        graded_tables = [PREVIOUS_TABLE_IDS.get(t, t) for t in selection.get("tables", ["table3", "table4"])]
        expected = {(table, language, model, method)
                    for table, _ in selected_groups(graded_tables, [language])
                    for model in selection.get("models", list(MODELS))
                    for method in (["chopchop", "gencor_type"] if table == "table4" else
                                   ["vanilla", "mundler" if language == "typescript" else "repair", "gencor"])}
        keys = [(PREVIOUS_TABLE_IDS.get(row["table"], row["table"]), row["language"], row["model"], row["method"])
                for row in summary]
        if language not in DATASETS or len(keys) != len(expected) or set(keys) != expected:
            raise ValueError(f"Incomplete or duplicate grading rows: {path}")
        if sum(row["evaluated"] for row in summary) != environment["cases"]:
            raise ValueError(f"Grading case count does not match its environment record: {path}")
        for key, row in zip(keys, summary):
            if key in results:
                raise ValueError(f"Multiple grading sources for {key}")
            population = row.get("full_population", row["evaluated"])
            passed = row["pass_at_1"]
            if type(passed) is not int or not 0 <= passed <= population:
                raise ValueError(f"Invalid pass count in {path}: {key}")
            results[key] = (passed, population)
    return results


def aggregate(data, compiler, pass_results=None, models=None, seeds=None, languages=None, tables=None):
    runs = load_runs(data)
    models = list(MODELS) if models is None else list(dict.fromkeys(models))
    seeds = list(range(5)) if seeds is None else list(dict.fromkeys(seeds))
    languages = list(DATASETS) if languages is None else languages
    tables = ["table3", "table4"] if tables is None else tables
    historical = read_json(data / "manifest.json").get("source_mode", "paper") == "paper"
    tokenizers, rows, case_rows = {}, [], []
    for table, language in selected_groups(tables, languages):
        dataset = {x["task_id"]: x for x in read_json(data / "datasets" / f"{DATASETS[language]}.json")
                   if x.get("language", language) == language}
        for model in models:
            methods = (["chopchop", "gencor_type"] if table == "table4" else
                       ["vanilla", "mundler" if language == "typescript" else "repair", "gencor"])
            group_rows = []
            for method in methods:
                counts = {"errors": 0, "selected": 0, "timed_cases": 0, "tokens": 0,
                          "zero_token_cases": 0, "time_s": 0.0}
                for seed in seeds:
                    selected = case_ids(task_list(data, table, language, model, seed))
                    run_method = method
                    if method == "vanilla" and language == "typescript":
                        run_method = "vanilla-full"
                    directory = runs[(table, language, model, seed, run_method)]
                    saved = paper_results.observations(directory)
                    for task in selected:
                        signature = dataset[task]["code_prompt"]
                        path = directory / f"{task}.json"
                        code_path = path.with_suffix(EXTENSIONS[language])
                        meta = case_metadata(code_path, saved.get(task))
                        archived = meta.get("archived_observation")
                        missing = recorded_exception(code_path, meta)
                        if missing or meta.get("crashed"):
                            error = True
                        elif archived is not None:
                            error = bool(int(archived["target_error"]))
                            if (language == "typescript" and archived["program_sha256"]
                                    and archived["grade_skip"] != "generation_exception"
                                    and not generation_timed_out(meta)):
                                code = code_path.read_text().split("\n\n// <System Prompt>", 1)[0]
                                error = target_error({"is_timeout": False}, code, language, compiler)
                        else:
                            code = code_path.read_text(encoding="utf-8")
                            if language == "typescript":
                                code = code.split("\n\n// <System Prompt>", 1)[0]
                            error = (historical and method == "vanilla") or target_error(meta, code, language, compiler)
                        counts["errors"] += int(error)
                        counts["selected"] += 1
                        timing = not missing and (method == "vanilla" or not error)
                        tokens = None
                        seconds = meta.get("total_time")
                        if archived is not None:
                            timing = timing and archived["timed_tokens"] != ""
                            if timing:
                                tokens = int(archived["timed_tokens"])
                                seconds = float(archived["timed_seconds"])
                        elif timing:
                            # Older ChopChop decoded counts include the fixed prefix.
                            # Each frequency entry counts accepted tokens, so its
                            # values recover the generation count for old and new runs.
                            token_meta = (dict(meta, decoded=sum(meta["frequency"].values()))
                                          if method == "chopchop" else meta)
                            tokens = token_count(token_meta, code, signature, model, tokenizers,
                                                 repair=method == "repair")
                            seconds = meta["total_time"]
                        analysis = None
                        if timing and table == "table4":
                            if archived is not None:
                                analysis = float(archived["analysis_seconds"])
                            elif method == "chopchop" and "total_realizability_time" in meta and "parsing_time" in meta:
                                analysis = meta["total_realizability_time"] - meta["parsing_time"]
                            elif method == "gencor_type" and "check_after_gen_time" in meta:
                                analysis = meta["check_after_gen_time"] - meta.get("check_after_gen_feed_time", 0)
                        if timing:
                            if not isinstance(seconds, (int, float)) or not math.isfinite(seconds) or seconds < 0:
                                raise ValueError(f"Invalid total_time: {path}")
                            if tokens == 0:
                                counts["zero_token_cases"] += 1
                            if tokens or language == "typescript":
                                counts["timed_cases"] += 1
                                counts["tokens"] += tokens
                                counts["time_s"] += seconds
                        case_rows.append({"table": table, "language": language, "model": model,
                                          "method": method, "seed": seed, "task_id": task,
                                          "target_error": bool(error),
                                          "timed": timing and (bool(tokens) or language == "typescript"),
                                          "tokens": tokens,
                                          "total_time": seconds, "analysis_seconds": analysis})
                population = len(dataset) * len(seeds) if table == "table3" else counts["selected"]
                key = (table, language, model, method)
                if pass_results and key in pass_results:
                    passed, graded_population = pass_results[key]
                    if graded_population != population:
                        raise ValueError(f"Graded population differs from table population: {key}")
                else:
                    passed = None
                row = {"table": table, "language": language, "model": model, "method": method,
                       "population": population, **counts,
                       "ms_per_token": 1000 * counts["time_s"] / counts["tokens"] if counts["tokens"] else None,
                       "pass_at_1": passed, "seeds": seeds}
                group_rows.append(row)
                print(f"{table} {language} {MODELS[model][0]} {METHODS[method]}: "
                      f"errors={row['errors']}, ms/token={display(row['ms_per_token'], 1)}, "
                      f"pass@1={display(passed) if passed is not None else 'pending grading'}", file=sys.stderr, flush=True)
            base = group_rows[0]
            for row in group_rows:
                row["error_reduction_pct"] = (100 * (base["errors"] - row["errors"]) / base["errors"]
                                               if base["errors"] else None)
                row["time_overhead_pct"] = (100 * (row["ms_per_token"] / base["ms_per_token"] - 1)
                                             if row["ms_per_token"] is not None and base["ms_per_token"] else None)
            rows.extend(group_rows)
    return rows, case_rows


def display(value, places=None):
    return "NA" if value is None else (f"{value:.{places}f}" if places is not None else str(value))


def write_formatted_table(output, table, title, columns, rows):
    if not rows:
        for suffix in ("csv", "txt", "tex"):
            (output / f"{table}.{suffix}").unlink(missing_ok=True)
        return

    with (output / f"{table}.csv").open("w", encoding="utf-8", newline="") as file:
        writer = csv.writer(file)
        writer.writerow(columns)
        writer.writerows(rows)

    cells = [columns] + [[display(value) for value in row] for row in rows]
    widths = [max(map(len, column)) for column in zip(*cells)]
    lines = [f"{table} — {title}"]
    for row in cells:
        lines.append(" | ".join(value.ljust(width) for value, width in zip(row, widths)).rstrip())
    text = "\n".join(lines)
    (output / f"{table}.txt").write_text(text + "\n", encoding="utf-8")
    print(text)

    tex = [r"\begin{tabular}{" + "l" * len(columns) + "}", r"\hline"]
    for row in cells:
        tex.append(" & ".join(value.replace("%", r"\%") for value in row) + r" \\")
    tex.extend([r"\hline", r"\end{tabular}"])
    if table in ("table3", "table4"):
        tex = [r"{\setlength{\tabcolsep}{3pt}", *tex, "}"]
    (output / f"{table}.tex").write_text("\n".join(tex) + "\n", encoding="utf-8")


def write_recorded_comparison(output, table, values):
    experiment = paper_results.EXPERIMENTS[table]
    fields = [("errors", "Errors"), ("errors_change_pct", "Errors change (%)"),
              ("ms_per_token", "ms/token"), ("ms_per_token_change_pct", "Time change (%)")]
    if table == "table4":
        fields.extend([("analysis_ms_per_token", "Analysis ms/token"),
                       ("analysis_ms_per_token_change_pct", "Analysis change (%)")])
    fields.extend([("pass_pct", "pass@1 (%)"), ("pass_pct_change_pct", "pass@1 change (%)")])

    rows = []
    for language in DATASETS:
        for model, tag in MODELS.values():
            for method in ("vanilla", "repair", "tcg", "chopchop", "gencor"):
                metrics = values.get(f"{experiment}/{language}/{tag}/{method}")
                if metrics is not None:
                    label = "TCG" if method == "tcg" else METHODS[method]
                    rows.append([language, model, label] + [metrics.get(key) for key, _ in fields])
    title = ("Effectiveness and overhead (changes relative to Vanilla)" if table == "table3"
             else "Comparison with ChopChop (changes relative to ChopChop)")
    columns = ["Language", "Model", "Method"] + [label for _, label in fields]
    write_formatted_table(output, table, title, columns, rows)


def write_additional_tables(output, values):
    completeness = []
    for language in DATASETS:
        for method, label in (("gencor", "GenCor"), ("tcg", "TCG")):
            metrics = values.get(f"completeness/{language}/{method}")
            if metrics is not None:
                completeness.append([language, label, metrics["population"], metrics["preserved"],
                                     metrics["preserved_pct"], metrics["false_rejections"],
                                     metrics["false_rejection_pct"]])
    write_formatted_table(output, "table5", "Preservation and false rejections",
                          ["Language", "Method", "Samples", "Preserved", "Preserved (%)",
                           "False rejections", "False rejections (%)"], completeness)

    ablation = []
    for model, tag in MODELS.values():
        metrics = values.get(f"ablation/python/{tag}")
        if metrics is not None:
            ablation.append([model, metrics["gencor_errors"], metrics["policyB_errors"],
                             metrics.get("gencor_timeouts"), metrics.get("freeze_off_timeouts")])
    write_formatted_table(output, "table6", "Python ablation (timeouts use seed 0)",
                          ["Model", "GenCor errors", "Policy B errors", "GenCor timeouts",
                           "Freeze OFF timeouts"], ablation)


def write_tables(output, rows, case_rows):
    output.mkdir(parents=True, exist_ok=True)
    (output / "tables.json").write_text(json.dumps({"rows": rows},
                                                  ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    with (output / "cases.csv").open("w", encoding="utf-8", newline="") as file:
        writer = csv.DictWriter(file, fieldnames=list(case_rows[0]))
        writer.writeheader()
        writer.writerows(case_rows)
    for table in ("table3", "table4"):
        selected = [row for row in rows if row["table"] == table]
        if not selected:
            # Do not leave a previous full-run table beside new subset results.
            for suffix in ("csv", "txt", "tex"):
                (output / f"{table}.{suffix}").unlink(missing_ok=True)
            continue
        fields = list(selected[0])
        with (output / f"{table}.csv").open("w", encoding="utf-8", newline="") as file:
            writer = csv.DictWriter(file, fieldnames=fields, extrasaction="ignore")
            writer.writeheader()
            writer.writerows(selected)
        nmethods = 3 if table == "table3" else 2
        labels = "Vanilla / Baseline / GenCor" if table == "table3" else "ChopChop / GenCor"
        lines = [f"{table} — {labels}",
                 "Baseline: ReSample (Python/OCaml), TCG (TypeScript).",
                 "language | model | errors | ms/token | pass@1"]
        tex = ["% Generated from saved programs; pass@1 uses saved or recomputed grading.",
               r"\begin{tabular}{ll" + "r" * (3 * nmethods) + "}", r"\hline",
               "Language & Model & " + " & ".join(["Errors"] * nmethods + ["ms/token"] * nmethods + ["pass@1"] * nmethods) + r" \\",
               " & & " + " & ".join(labels.split(" / ") * 3) + r" \\", r"\hline"]
        for i in range(0, len(selected), nmethods):
            group = selected[i:i + nmethods]
            language, model = group[0]["language"], MODELS[group[0]["model"]][0]
            values = [[display(row[key], places) for row in group]
                      for key, places in (("errors", None), ("ms_per_token", 1), ("pass_at_1", None))]
            lines.append(" | ".join([language, model] + [" / ".join(xs) for xs in values]))
            tex.append(" & ".join([language, model] + sum(values, [])) + r" \\")
        tex += [r"\hline", r"\end{tabular}"]
        (output / f"{table}.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")
        (output / f"{table}.tex").write_text("\n".join(tex) + "\n", encoding="utf-8")
        print("\n".join(lines))


def published_comparisons(rows, cases):
    timed = defaultdict(list)
    for case in cases:
        if case["timed"]:
            timed[case["table"], case["language"], case["model"], case["method"]].append(case)
    result, references = {}, {}
    for row in rows:
        table, lang, model, method = (row[k] for k in ("table", "language", "model", "method"))
        tag = MODELS[model][1]
        group = timed[table, lang, model, method]
        analysis = [r["analysis_seconds"] for r in group]
        analysis_s = math.fsum(analysis) if table == "table4" and None not in analysis else None
        experiment = paper_results.EXPERIMENTS[table]
        passed = row["pass_at_1"]
        values = paper_results.comparison_values(experiment, lang, tag, row["errors"], passed, row["population"],
                                                 row["tokens"], math.fsum(r["total_time"] for r in group), analysis_s)
        key = (table, lang, model)
        if method in ("vanilla", "chopchop"):
            references[key] = (values, passed)
        else:
            baseline, base_pass = references[key]
            paper_results.relative(values, baseline, passed, base_pass)
        name = {"gencor_type": "gencor", "mundler": "tcg"}.get(method, method)
        result["/".join((experiment, lang, tag, name))] = values
    return result


def recorded_tables(output, tables, languages, models, seeds):
    experiments = {paper_results.EXPERIMENTS[t] for t in tables}
    seeds = set(map(str, seeds))
    rows = [r for r in paper_results.cases() if r["experiment"] in experiments and
            r["language"] in languages and r["model"] in models and r["seed"] in seeds]
    if not rows:
        raise ValueError("No archived observations match this selection.")
    values = paper_results.aggregate(rows)
    full = (experiments == set(paper_results.EXPERIMENTS.values()) and set(languages) == set(DATASETS)
            and set(models) == set(MODEL_IDS) and seeds == set(map(str, range(5))))
    if full:
        paper_results.check(rows, values)
    output.mkdir(parents=True, exist_ok=True)
    for table in ("table3", "table4"):
        write_recorded_comparison(output, table, values)
    write_additional_tables(output, values)
    (output / "paper-values.json").write_text(json.dumps(values, indent=2) + "\n")
    if full:
        (output / "profile.json").write_text(json.dumps(paper_results.profile_results(), indent=2) + "\n")
    print(f"Wrote {sum(map(len, values.values()))} values from {len(rows)} observations to {output / 'paper-values.json'}")


def additional_results(data, tables, languages, models, seeds, compiler):
    runs = load_runs(data)
    rows = []
    for table, language in selected_groups(tables, languages):
        for tag in models:
            model = MODEL_IDS[tag]
            for seed in seeds:
                for method in experiment_methods(table, language, seed):
                    tasks = case_ids(task_list(data, table, language, model, seed, method))
                    root = runs[table, language, model, seed, method]
                    saved = paper_results.observations(root)
                    for task in tasks:
                        code = root / (task + EXTENSIONS[language])
                        meta = case_metadata(code, saved.get(task))
                        if "archived_observation" in meta:
                            rows.append(meta["archived_observation"])
                            continue
                        missing = recorded_exception(code, meta)
                        crashed = missing or bool(meta.get("crashed"))
                        error = crashed or target_error(meta, code.read_text().split("\n\n// <System Prompt>", 1)[0],
                                                        language, compiler)
                        row = dict(experiment=paper_results.EXPERIMENTS[table], language=language, model=tag,
                                   method="tcg" if method == "mundler" else method, seed=str(seed),
                                   target_error=int(error), timeout=str(int(bool(meta.get("is_timeout")))))
                        if table == "table5":
                            if method == "mundler" and not missing:
                                rejected = meta["n_resamples"] > 0
                            else:
                                rejected = (missing or meta.get("semantic_reject") or meta.get("tagcor_reject")
                                            or any(int(k) > 1 and n > 0 for k, n in meta.get("frequency", {}).items()))
                            row["false_rejection"] = int(bool(rejected))
                        rows.append(row)
    return paper_results.aggregate(rows)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data", type=Path, default=ROOT / "data/paper")
    parser.add_argument("--output", type=Path, default=ROOT / "output/paper-tables")
    parser.add_argument("--pass-results", type=Path, nargs="+", default=[], help="Existing paper-pass summary.json files for the selected data and seeds")
    parser.add_argument("--workers", type=int, default=8, help="Parallel workers for missing functional grading (default: 8)")
    parser.add_argument("--eval-seed", type=int, default=0, help="Python evaluation RNG seed (default: 0)")
    add_selection_arguments(parser, published=True)
    parser.add_argument("--languages", nargs="+", choices=list(DATASETS), default=list(DATASETS))
    args = parser.parse_args()
    args.tables = args.tables or ["table3", "table4"]
    for name in ("models", "seeds", "tables", "languages"):
        setattr(args, name, list(dict.fromkeys(getattr(args, name))))
    data, output = args.data.resolve(), args.output.resolve()
    if output == data or data in output.parents:
        parser.error("Output must be outside the preserved paper data directory.")
    if not selected_groups(args.tables, args.languages):
        parser.error("The selected tables have no rows for these languages.")
    if args.workers < 1 or not 0 <= args.eval_seed < 2**32:
        parser.error("--workers must be positive and --eval-seed must be in [0, 2**32).")
    data_root = (ROOT / "data").resolve()
    if output == data_root or data_root in output.parents:
        parser.error("Output must be outside bundled experiment data.")
    execute(args, data, output)


def execute(args, data, output):
    scored = [table for table in args.tables if table in ("table3", "table4")]
    additional = [table for table in args.tables if table not in scored]
    if args.pass_results and not scored:
        raise ValueError("Tables 5 and 6 use generation measurements and do not take pass results.")
    pass_results = load_pass_results(args.pass_results, data, args.seeds, args.eval_seed)
    sys.path.insert(0, str(ROOT / "tools/gencor"))
    with (offline_typescript_compiler() if "typescript" in args.languages else nullcontext()) as compiler:
        rows, case_rows = aggregate(data, compiler, pass_results,
                                   [MODEL_IDS[tag] for tag in args.models], args.seeds, args.languages, scored)
        extra_values = (additional_results(data, additional, args.languages, args.models, args.seeds, compiler)
                        if additional else {})
    missing = [row for row in rows if row["pass_at_1"] is None]
    for language, model in dict.fromkeys((row["language"], row["model"]) for row in missing):
        pending = [row for row in missing if row["language"] == language and row["model"] == model]
        tables = list(dict.fromkeys(row["table"] for row in pending))
        tag = MODELS[model][1]
        (output / "pass").mkdir(parents=True, exist_ok=True)
        # paper-pass requires a new directory; retain every grading run and its
        # provenance even when the same table output directory is used again.
        grade_output = Path(tempfile.mkdtemp(prefix=f"{language}-{tag}-", dir=output / "pass")) / "results"
        print(f"Computing missing pass@1 from saved programs: {language} {tag}, "
              f"tables {', '.join(tables)}, seeds {args.seeds}; results: {grade_output}", flush=True)
        subprocess.run([sys.executable, str(ROOT / "paper-pass"), "--language", language,
                        "--data", str(data), "--output", str(grade_output),
                        "--models", tag, "--seeds", *map(str, args.seeds), "--tables", *tables,
                        "--workers", str(args.workers), "--eval-seed", str(args.eval_seed)],
                       cwd=ROOT, check=True)
        graded = load_pass_results([grade_output / "summary.json"], data, args.seeds, args.eval_seed)
        # A grading job covers all methods in its selected tables. Only fill
        # missing values; keep any explicitly supplied counts.
        for row in pending:
            key = (row["table"], language, model, row["method"])
            passed, population = graded[key]
            if population != row["population"]:
                raise ValueError(f"Graded population differs from table population: {key}")
            row.update(pass_at_1=passed)
    output.mkdir(parents=True, exist_ok=True)
    if rows:
        write_tables(output, rows, case_rows)
    write_additional_tables(output, extra_values)
    published = published_comparisons(rows, case_rows)
    published.update(extra_values)
    (output / "paper-values.json").write_text(json.dumps(published, indent=2, sort_keys=True) + "\n")
    print(f"\nSaved to {output}")


if __name__ == "__main__":
    main()
