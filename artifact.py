#!/usr/bin/env python3
"""Reproduce the camera-ready GenCor experiments."""
import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "scripts"))
from camera_runs import orders, run
from camera_tables import DATASETS, KEY, MODELS, aggregate, cases, check, profile_results

EXPERIMENTS = ("main", "chopchop", "completeness", "ablation")
METHODS = ("vanilla", "gencor", "repair", "tcg", "chopchop", "policyB", "freeze-off")


def selection(parser, language_required=False):
    parser.add_argument("--experiment", choices=EXPERIMENTS)
    parser.add_argument("--language", choices=DATASETS, required=language_required)
    parser.add_argument("--model", choices=MODELS)
    parser.add_argument("--method", choices=METHODS)
    parser.add_argument("--seed", choices=tuple(map(str, range(5))))
    parser.add_argument("--task", help="Exact benchmark task ID")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="action", required=True)
    tables = sub.add_parser("tables", help="Aggregate saved per-case observations using the Python standard library")
    tables.add_argument("--check", action="store_true", help="Compare the primary values in all four tables and verify program hashes and task lists")
    tables.add_argument("--grades", nargs="+", type=Path, help="Aggregate fresh paper-pass JSONL files covering the recorded cohorts")
    tables.add_argument("--output", type=Path, help="Write computed values as JSON")
    profile = sub.add_parser("profile", help="Recompute analyzer overhead and paired Freeze OFF ratios from the per-case counters")
    profile.add_argument("--output", type=Path, help="Write computed values as JSON")
    generate = sub.add_parser("run", help="Run the selected paper configurations")
    selection(generate)
    generate.add_argument("--dry-run", action="store_true", help="Print commands without downloading weights or running generation")
    generate.add_argument("--output", type=Path, default=ROOT / "output/reproduction")
    args = parser.parse_args(sys.argv[1:] or ["tables", "--check", "--output", "tables.json"])
    if args.action == "run":
        count = run(args)
        print(f"{count} configurations {'selected' if args.dry_run else 'finished'}.")
        return
    if args.action == "profile":
        data = json.dumps(profile_results(), indent=2) + "\n"
        if args.output:
            args.output.write_text(data)
        else:
            print(data, end="")
        return
    rows = list(cases())
    if args.grades:
        if args.check:
            parser.error("Use --check with the archived observations. Fresh runs have their own timings and outputs.")
        expected = {tuple(r[k] for k in KEY) for r in rows}
        fresh = {}
        for path in args.grades:
            with path.open() as stream:
                for line in stream:
                    record = json.loads(line)
                    key = tuple(record[k] for k in KEY)
                    if key in fresh or key not in expected or "observation" not in record:
                        raise ValueError(f"Duplicate, unknown or unfinished fresh case: {key}")
                    fresh[key] = dict(zip(KEY, key), **record["observation"])
        if len(fresh) != len(expected):
            raise ValueError(f"Fresh grading covers {len(fresh)}/{len(expected)} required cases")
        rows = list(fresh.values())
    values = aggregate(rows)
    if args.check:
        count = check(rows, values)
        from collections import defaultdict
        groups = defaultdict(set)
        for row in rows:
            groups["/".join(row[k] for k in KEY[:5])].add(row["task_id"])
        ordered = orders()
        if groups.keys() != ordered.keys() or any(len(ids) != len(groups[k]) or set(ids) != groups[k] for k, ids in ordered.items()):
            raise ValueError("Rerun task lists differ from saved observations")
        print(f"Verified {sum(map(len, values.values()))} paper values, {len(rows)} cases, {count} programs, and {len(ordered)} run configurations.", file=sys.stderr)
    data = json.dumps(values, indent=2) + "\n"
    if args.output:
        args.output.write_text(data)
    else:
        print(data, end="")


if __name__ == "__main__":
    main()
