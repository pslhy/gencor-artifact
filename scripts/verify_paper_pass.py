#!/usr/bin/env python3
"""Regrade saved paper programs; Python/OCaml reuse the preserved evaluators."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import shlex
import subprocess
import sys
import tempfile
import time

from camera_tables import DATA, KEY, ROOT, cases, dataset, programs
from camera_runs import matches, orders, variant_directory
sys.path.insert(0, str(ROOT))
from artifact import selection
sys.path.insert(0, str(ROOT / "tools/gencor"))
from lsp.runtime import backend_path

EXTENSIONS = {"python": ".py", "ocaml": ".ml", "typescript": ".ts"}


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


sys.path.insert(0, str(ROOT / "tools/evaluation"))
import eval_bcb
import eval_ocaml

GENERATION_FAILURE_FIELDS = ("is_err", "is_uv", "is_synerr", "is_timeout")


def grade_case(job):
    path = Path(job["code_path"])
    raw = path.read_text(encoding="utf-8")
    result = {key: value for key, value in job.items() if key not in ("test", "entry_point", "ocaml", "node", "typescript", "metadata")}
    result["code_sha256"] = hashlib.sha256(path.read_bytes()).hexdigest()
    result["test_sha256"] = hashlib.sha256(job["test"].encode()).hexdigest()
    metadata = job.get("metadata", {})
    skip_reason = ("generation_timeout" if metadata.get("is_timeout") else
                   "generation_failure" if any(metadata.get(k, False) for k in GENERATION_FAILURE_FIELDS)
                   else job.get("skip_reason"))
    if skip_reason:
        result.update(status="failed", detail="Functional tests not run: " + skip_reason,
                      skip_reason=skip_reason, test_executed=False,
                      tests_passed=0, tests_run=0, elapsed_s=0.0)
        return result
    started = time.monotonic()
    # The original Python evaluator creates task directories without removing
    # them; keep all of those under one disposable directory for this case.
    with tempfile.TemporaryDirectory(prefix="gencor-grade-") as temporary:
        previous = tempfile.tempdir
        tempfile.tempdir = temporary
        try:
            if job["language"] == "python":
                code = eval_bcb.extract_last_turn(raw) if job["method"] == "repair" else raw
                code = code.replace("`", "")
                ntotal = len(eval_bcb._TESTDEF.findall(job["test"])) or 1
                status, detail, passed, total = eval_bcb.run_one(
                    code, job["test"], job["entry_point"], ntotal, 12, seed=job["eval_seed"])
            elif job["language"] == "ocaml":
                code = (eval_ocaml.extract_last_turn(raw) if job["method"] == "repair"
                        else eval_ocaml.strip_echo(raw))
                status, detail, passed, total = eval_ocaml.run_one(job["ocaml"], code, job["test"], 12)
            else:
                code = raw.split("\n\n// <System Prompt>", 1)[0].split("```", 1)[0]
                response = Path(temporary) / "result.json"
                env = dict(os.environ, GENCOR_TYPESCRIPT_PATH=job["typescript"])
                try:
                    with (Path(temporary) / "execution.log").open("w") as log:
                        process = subprocess.run(
                            [job["node"], str(ROOT / "tools/evaluation/eval_typescript.js"), str(response)],
                            input=json.dumps({"code": code, "tests": job["test"]}),
                            text=True, stdout=log, stderr=log, cwd=temporary, env=env, timeout=5)
                    if response.exists() and process.returncode == 0:
                        grade = read_json(response)
                        status, detail = grade["status"], grade["detail"]
                    else:
                        status = "failed"
                        detail = f"ProcessExit {process.returncode}; " + (Path(temporary) / "execution.log").read_text(errors="replace")[-2000:]
                except subprocess.TimeoutExpired:
                    status, detail = "timeout", "5s functional evaluation timeout"
                passed, total = int(status == "passed"), 1
        finally:
            tempfile.tempdir = previous
    result.update(status=status, detail=detail, test_executed=True, tests_passed=passed, tests_run=total,
                  elapsed_s=time.monotonic() - started)
    return result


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


def observation(r, meta, compile_error, passed, selected_failure, exception=False):
    exp, lang, method = r["experiment"], r["language"], r["method"]
    timeout = bool(meta.get("is_timeout"))
    error = bool(exception or timeout or meta.get("crashed") or
                 (compile_error if lang == "typescript" else meta.get("is_synerr") or meta.get("is_uv")))
    timing = exp in ("main", "chopchop") and (selected_failure if method == "vanilla" else not error)
    tokens = seconds = analysis = rejected = ""
    if timing and meta:
        turns = meta.get("decoded_at_turn")
        count = turns[str(meta["turns"])] if method == "repair" and turns else meta["decoded"]
        if count or lang == "typescript":
            tokens, seconds = str(count), str(meta["total_time"])
            if exp == "chopchop":
                analysis = (meta["total_realizability_time"] - meta["parsing_time"] if method == "chopchop"
                            else meta["check_after_gen_time"] - meta.get("check_after_gen_feed_time", 0))
    if exp in ("completeness", "ablation"):
        if not meta:
            rejected = True
        elif method == "tcg":
            rejected = meta["n_resamples"] > 0
        else:
            rejected = bool(meta.get("semantic_reject") or meta.get("tagcor_reject") or
                            any(int(k) > 1 and v > 0 for k, v in meta.get("frequency", {}).items()))
        rejected = str(int(rejected))
    return dict(target_error=str(int(error)), passed=str(int(passed)) if exp in ("main", "chopchop") else "",
                timed_seconds=seconds, timed_tokens=tokens, analysis_seconds=analysis, false_rejection=rejected,
                timeout=str(int(timeout)) if meta else "")


def main():
    parser = argparse.ArgumentParser(description="Regrade saved or newly generated programs on the bundled benchmark tests.")
    selection(parser, language_required=True)
    location = parser.add_mutually_exclusive_group()
    location.add_argument("--run-root", type=Path, help="Read fresh outputs from the root passed to artifact.py run")
    location.add_argument("--program-dir", type=Path, help="Native output variant directory for one selected experiment/model/method/seed")
    parser.add_argument("--output", type=Path, help="Write per-case results as JSON Lines (default: stdout)")
    args = parser.parse_args()
    if args.program_dir and (not args.program_dir.is_dir() or not all((args.experiment, args.model, args.method, args.seed is not None))):
        parser.error("--program-dir needs an existing variant directory and an explicit experiment, model, method, and seed")
    if args.language == "python" and os.environ.get("PYTHONHASHSEED") != "0":
        os.execve(sys.executable, [sys.executable, *sys.argv], dict(os.environ, PYTHONHASHSEED="0"))
    selected = [r for r in cases() if matches(args, [r[k] for k in ("experiment", "language", "model", "method", "seed")])
                and (not args.task or r["task_id"] == args.task)]
    if not selected:
        parser.error("No recorded cases match this selection")
    fresh = args.run_root is not None or args.program_dir is not None
    settings = read_json(DATA / "settings.json")
    failures = {k: set(v) for k, v in orders().items() if k.startswith("main/") and "/gencor/" in k}
    bench = dataset(args.language)
    binaries = {name: backend_path(name) for name in ({"python": [], "typescript": ["node", "typescript"], "ocaml": ["ocaml"]}[args.language])}
    if args.language == "python":
        import faker
        import numpy
    output = args.output.open("x") if args.output else sys.stdout
    try:
        with tempfile.TemporaryDirectory(prefix="gencor-programs-") as scratch:
            tmp = Path(scratch)
            ext = EXTENSIONS[args.language]
            if not fresh:
                wanted = {r["program_sha256"] for r in selected if r["program_sha256"]}
                for digest, code in programs():
                    if digest in wanted:
                        (tmp / (digest + ext)).write_bytes(code.encode())
                        wanted.remove(digest)
                if wanted:
                    raise ValueError(f"{len(wanted)} archived programs missing")
            compiler = None
            if args.language == "typescript":
                from lsp.TypeScriptCompilerAPI import TypeScriptCompilerAPI
                wrapper = tmp / "node"
                wrapper.write_text("#!/bin/sh\nexec " + shlex.quote(binaries["node"]) + ' --stack-size=4096 "$@"\n')
                wrapper.chmod(0o700)
                os.environ["GENCOR_NODE_PATH"] = str(wrapper)
                compiler = TypeScriptCompilerAPI(root=scratch)
            try:
                for r in selected:
                    task = r["task_id"]
                    item = bench[task]
                    key = tuple(r[k] for k in KEY[:5])
                    directory = args.program_dir
                    if args.run_root:
                        job_dir = args.run_root.joinpath(*key)
                        single = job_dir / "single" / task
                        if args.task and single.is_dir():
                            job_dir = single
                        directory = variant_directory(key, settings["models"][r["model"]]["id"], job_dir)
                    code = directory / (task + ext) if fresh else tmp / (r["program_sha256"] + ext)
                    meta = {}
                    known_exception = False
                    result = {k: r[k] for k in ("experiment", "language", "model", "method", "seed", "task_id")}
                    result["recorded_pass"] = bool(int(r["passed"])) if r["passed"] else None
                    if not code.exists():
                        known_exception = (code.with_name(code.stem + "_error.txt").exists() if fresh else True)
                        result.update(status="generation_exception" if known_exception else "missing_output", test_executed=False)
                    else:
                        meta = read_json(code.with_suffix(".json")) if fresh else {}
                        skip = ("generation_exception" if meta.get("crashed") else None) if fresh else r["grade_skip"]
                        # Recheck the TypeScript compiler independently on saved code, even when the original grade skipped it.
                        if skip == "typescript_compiler_error":
                            skip = None
                        if compiler:
                            raw = code.read_text().split("\n\n// <System Prompt>", 1)[0]
                            result["compile_error"] = target_error({"is_timeout": False}, raw, "typescript", compiler)
                            if result["compile_error"]:
                                skip = "typescript_compiler_error"
                        job = dict(code_path=str(code), language=args.language, method=r["method"], test=item["test" if args.language == "python" else "tests"],
                                   entry_point=item.get("entry_point", "task_func"), eval_seed=0, metadata=meta, skip_reason=skip, **binaries)
                        graded = ({"status": "not_scored", "test_executed": False} if args.run_root and r["experiment"] in ("ablation", "completeness")
                                  else grade_case(job))
                        for field in ("status", "detail", "skip_reason", "test_executed", "tests_passed", "tests_run", "code_sha256"):
                            result[field] = graded.get(field)
                    if fresh and result["status"] != "missing_output":
                        cohort = f"main/{args.language}/{r['model']}/gencor/{r['seed']}"
                        result["observation"] = observation(r, meta, result.get("compile_error"), result["status"] == "passed",
                                                            task in failures[cohort], known_exception)
                    print(json.dumps(result, ensure_ascii=False), file=output, flush=True)
            finally:
                if compiler:
                    compiler.close()
    finally:
        if args.output:
            output.close()


if __name__ == "__main__":
    main()
