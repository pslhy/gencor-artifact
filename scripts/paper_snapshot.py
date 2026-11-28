"""Expose the final observations to the reviewed per-program experiment tools."""
import hashlib
import json
import os
import tempfile
from contextlib import contextmanager
from pathlib import Path

from paper_results import DATA, ROOT, EXPERIMENTS, cases, orders, programs

TABLES = {experiment: table for table, experiment in EXPERIMENTS.items()}
CHECKERS = {"python": ["uv_open", "ummac", "ai"], "ocaml": ["uv_open", "ummac", "kind"],
            "typescript": ["sem_type"]}
EXTENSIONS = {"python": ".py", "ocaml": ".ml", "typescript": ".ts"}


@contextmanager
def paper_data(source, tables, languages, models, seeds):
    """Accept native manifests unchanged, or expand a selection of the bundled final data."""
    source = source.resolve()
    if source != ROOT / "data/paper" or (source / "manifest.json").is_file():
        yield source
        return
    with tempfile.TemporaryDirectory(prefix="gencor-paper-") as temporary:
        data = Path(temporary)
        settings = json.loads((DATA / "settings.json").read_text())
        (data / "datasets").symlink_to(source / "datasets", target_is_directory=True)
        (data / "case-lists").mkdir()
        for entry in (source / "case-lists").iterdir():
            (data / "case-lists" / entry.name).symlink_to(entry, target_is_directory=True)
        folders = {}
        runs = []
        task_order = orders()
        for key in task_order:
            experiment, lang, tag, method, seed = key.split("/")
            if experiment not in TABLES:
                continue
            table = TABLES[experiment]
            run_method = {"tcg": "mundler"}.get(method, method)
            if table == "table2" and method == "gencor":
                run_method = "gencor_type"
            if method == "vanilla" and lang == "typescript":
                run_method = "vanilla-full"
            relative = Path("results", table, lang, tag, method, "seed-" + seed)
            folder = data / relative
            folder.mkdir(parents=True)
            model = settings["models"][tag]
            checker, *flags = CHECKERS[lang] if method in ("gencor", "policyB", "freeze-off") else ["none"]
            if method in ("policyB", "freeze-off"):
                checker = "policyB" if method == "policyB" else "uv_open_no_freeze"
            config = dict(settings["languages"][lang], model=model["id"], revision=model["revision"],
                          seed=int(seed), checker_base=checker, checker_flags=flags, timeout=90,
                          temperature=1.0, top_p=1.0, top_k=0, repetition_penalty=1.0,
                          rejection_sampling=5 if method == "repair" else 1)
            (folder / "config.json").write_text(json.dumps(config))
            runs.append(dict(table=table, language=lang, model=model["id"], seed=int(seed),
                             method=run_method, destination=str(relative)))
            if table in tables and lang in languages and tag in models and int(seed) in seeds:
                folders[experiment, lang, tag, method, seed] = folder
                if table in ("table5", "table6"):
                    path = data / "case-lists" / table / lang / tag / run_method / f"seed-{seed}.txt"
                    path.parent.mkdir(parents=True, exist_ok=True)
                    path.write_text("\n".join(task_order[key]) + "\n")
                elif method == "gencor":
                    path = (source / "case-lists/table2/tasks.txt" if table == "table2" else
                            source / "case-lists/table1" / lang / tag / f"seed-{seed}.txt")
                    if path.read_text().splitlines() != task_order[key]:
                        raise ValueError(f"Reviewed case list differs from final selection: {path}")

        # Keep this identity independent of the selection so summaries from disjoint
        # runs can be reused. The final release checksums identify the underlying data.
        checksums = (DATA / "SHA256SUMS").read_text()
        for entry in checksums.splitlines():
            digest, filename = entry.split(maxsplit=1)
            if hashlib.sha256((ROOT / filename).read_bytes()).hexdigest() != digest:
                raise ValueError(f"Final artifact checksum mismatch: {filename}")
        manifest = dict(source_mode="camera-ready", checksums=checksums, runs=runs)
        (data / "manifest.json").write_text(json.dumps(manifest, sort_keys=True))
        paths = {}
        for row in cases():
            key = tuple(row[k] for k in ("experiment", "language", "model", "method", "seed"))
            if key not in folders:
                continue
            base = folders[key] / row["task_id"]
            base.parent.mkdir(parents=True, exist_ok=True)
            base.with_suffix(".json").write_text(json.dumps({"archived_observation": row}))
            if row["experiment"] in ("completeness", "ablation"):
                continue  # These tables use the recorded checker outcomes and timeouts.
            digest = row["program_sha256"]
            if digest:
                paths.setdefault(digest, []).append(base.with_suffix(EXTENSIONS[row["language"]]))
            elif row["grade_skip"] != "generation_exception":
                raise ValueError(f"Missing final program: {key} {row['task_id']}")
        for digest, code in programs():
            targets = paths.pop(digest, [])
            if targets:
                first, *others = targets
                first.write_bytes(code.encode())
                for path in others:
                    os.link(first, path)
        if paths:
            raise ValueError(f"Missing archived program {next(iter(paths))}")
        yield data
