"""Launch the recorded case lists through the three generation backends."""
import gzip
import json
import os
import shlex
import subprocess
import sys
from pathlib import Path

from camera_tables import DATA, DATASETS, ROOT, dataset

ALIASES = {"codellama-7b": "llama7b", "codellama-34b": "llama34b", "deepseek-6.7b": "deepseek", "qwen2.5-coder-7b": "qwen"}
CHECKERS = {"python": ["uv_open", "ummac", "ai"], "ocaml": ["uv_open", "ummac", "kind"], "typescript": ["sem_type"]}


def orders():
    with gzip.open(DATA / "task-order.json.gz", "rt") as stream:
        return json.load(stream)


def matches(args, key):
    return all(getattr(args, name) in (None, value) for name, value in
               zip(("experiment", "language", "model", "method", "seed"), key))


def command_for(key, settings, job):
    experiment, lang, tag, method, seed = key
    model = settings["models"][tag]["id"]
    out = str(job / "generated")
    ids = str(job / "tasks.txt")
    bench = str(job / "benchmark.json")
    if method == "tcg":
        return [str(ROOT / "tcg-run"), "--model", model, "--bench", bench, "--seeds", seed,
                "--temp", "1.0", "--timeout", "90", "--max-tokens", "0", "--try-top-k", str(10**16),
                "--device", "cuda:0", "--output-root", out, "--runset", experiment, "--exp-id", "paper",
                "--variant", "tcg", "--constrained", "True", "--layout", "gencor"]
    if method == "chopchop":
        return [str(ROOT / "chopchop-run"), "--models", ALIASES[tag], "--checkers", "semantic",
                "--temps", "1.0", "--benchmark-json", bench, "--index-file", ids, "--seeds", seed,
                "--timeout", "90", "--top-p", "1.0", "--repetition-penalty", "1.0", "--output", out,
                "--exp-id", "paper", "--variant", "chopchop"]
    checker = list(CHECKERS[lang])
    if method in ("repair", "vanilla"):
        checker = ["none"]
    elif method in ("freeze-off", "policyB"):
        checker[0] = "uv_open_no_freeze" if method == "freeze-off" else method
    prompt = settings["languages"][lang]
    return [str(ROOT / "gencor-run"), "-m", model, "-l", lang, "-c", *checker,
            "-b", DATASETS[lang], "-f", ids, "-o", out, "-x", "paper", "-v", f"{method}-s{seed}",
            "-s", seed, "-d", "0", "--chat", "-t", "90", "-T", "1.0", "-p", "1.0", "-k", "0",
            "-R", "1.0", "--prefix", prompt["prefix"], "--postfix", prompt["postfix"],
            "--system-prompt-suffix", "", "-r", "5" if method == "repair" else "1",
            "--forward-mode", "generate", "--resume", "--log", "0", prompt["prompt"]]


def variant_directory(key, model_id, job):
    experiment, lang, _, method, seed = key
    directory = job / "generated"
    if method == "tcg":
        directory = directory / experiment
    variant = "chopchop-sem_type" if method == "chopchop" else method
    return directory / lang / model_id / "paper" / f"{variant}-s{seed}"


def pinned_environment(tag, model, pins, env):
    if tag not in pins:
        sys.path.insert(0, str(ROOT / "tools/gencor"))
        from lsp.runtime import backend_path
        pins[tag] = subprocess.check_output(
            [backend_path("python"), str(ROOT / "scripts/pin_model.py"), model["id"], model["revision"]],
            text=True, env=env).strip()
    return dict(env, HF_HUB_CACHE=pins[tag], TRANSFORMERS_CACHE=pins[tag], HF_HUB_OFFLINE="1")


def run_driver(command, env, log=None):
    """Retry only GenCor's pre-generation transducer construction failure."""
    driver = command[1] if command[0] == sys.executable else command[0]
    attempt = 1
    while True:
        try:
            subprocess.run(command, cwd=ROOT, env=env, stdout=log,
                           stderr=subprocess.STDOUT if log else None, check=True)
            return
        except subprocess.CalledProcessError as exc:
            if exc.returncode != 42 or Path(driver) != ROOT / "gencor-run":
                raise
            attempt += 1
            message = f"GenCor initialization exited 42; retrying (attempt {attempt})."
            print(message, flush=True)
            if log:
                print(message, file=log, flush=True)


def run(args):
    settings = json.loads((DATA / "settings.json").read_text())
    datasets = {lang: dataset(lang) for lang in DATASETS}
    count = 0
    pins = {}
    for key, tasks in orders().items():
        parts = key.split("/")
        experiment, lang, tag, method, seed = parts
        if not matches(args, parts) or (args.task and args.task not in tasks):
            continue
        if args.task:
            tasks = [args.task]
        for task in tasks:
            if task not in datasets[lang]:
                raise ValueError(f"Unknown task {lang}/{task}")
        job = args.output.resolve().joinpath(*parts)
        if args.task:
            job = job / "single" / args.task
        command = command_for(parts, settings, job)
        print(f"{key} ({len(tasks)} cases)\n$ {shlex.join(command)}", flush=True)
        count += 1
        if args.dry_run:
            continue
        env = os.environ.copy()
        env.setdefault("GENCOR_RUNTIME_CONFIG", str(ROOT / ".gencor/runtime.json"))
        env = pinned_environment(tag, settings["models"][tag], pins, env)
        job.mkdir(parents=True, exist_ok=True)
        (job / "tasks.txt").write_text("\n".join(tasks) + "\n")
        if method in ("tcg", "chopchop"):
            (job / "benchmark.json").write_text(json.dumps([datasets[lang][t] for t in tasks]))
        run_driver(command, env)
    if not count:
        raise ValueError("No recorded cases match this selection (task IDs are case-sensitive).")
    return count
