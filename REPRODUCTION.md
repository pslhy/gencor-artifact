# Reproducing the GenCor experiments

Run commands from the package root, the directory containing `artifact.py`. For an overview of the implementations and data, see the [artifact README](README.md).

## Rebuild the camera-ready tables

From the repository root, run the following with Python 3.8 or later. This reads the saved observations on CPU. Model weights and language toolchains are only needed for the later steps.

```bash
python3 artifact.py --recorded --output output/paper
```

The optional command `sha256sum -c data/camera-ready/SHA256SUMS` checks all benchmark inputs and camera-ready data files.

The archive reader calculates 264 values, including the percentage-change annotations, and compares them with the camera-ready manuscript. It also verifies program hashes, task lists and vanilla populations. It writes the table values to `output/paper/paper-values.json` and the analyzer overhead and paired Freeze OFF measurements to `output/paper/profile.json`.

| Table | Key in `paper-values.json` | What it reproduces | One result to check |
| --- | --- | --- | --- |
| 3 | `main` | Effectiveness, time per token and pass@1, four models, five seeds | Python, CodeLlama 7B, 105 vanilla errors, 51 with ReSample and 38 with GenCor |
| 4 | `chopchop` | Both methods on 72 TypeScript tasks per seed | CodeLlama 7B, semantic analysis takes 26.3 ms/token with ChopChop and 12.6 with GenCor |
| 5 | `completeness` | Preservation and false rejection on vanilla successes | Of 9,462 TypeScript samples, GenCor preserves 9,202 and TCG preserves 8,916 |
| 6 | `ablation` | Python Policy B over seeds 0–4 and Freeze OFF on seed 0 | CodeLlama 7B timeouts rise from 11 to 18 with freezing disabled |

For TypeScript with CodeLlama 7B, Table 3 reports pass@1 to two decimal places. Of the 2,745 samples, Vanilla passes 1,143 (41.64%), TCG passes 1,190 (43.35%), and GenCor passes 1,192 (43.42%).

### Evidence and aggregation

- `data/paper/datasets/` contains the benchmark prompts and tests. Each model has 148 Python tasks, 510 OCaml tasks and 549 TypeScript tasks. The OCaml input file contains multiple languages. Select its OCaml records before counting.
- `data/camera-ready/cases.csv.gz` contains 71,213 observations keyed by experiment, language, model, method, seed and task ID. Timings are seconds. An empty field marks an inapplicable or unavailable measurement. A generation exception can have an outcome and no saved program. Experiments reuse some programs.
- `programs.jsonl.gz` stores 60,800 distinct programs as pairs of SHA-256 digest and original source text. The `program_sha256` field joins observations to programs. `grade_skip` preserves the generation-time reason for omitting a functional test when known. The grader reruns TypeScript compilation.
- `task-order.json.gz` gives the ordered tasks for all 344 generation configurations. `settings.json` gives the prompts and immutable model revisions. `profiling.csv.gz` contains the per-program counters and times for the analyzer and caching measurements. `paper-values.json` contains the comparison values transcribed from the manuscript.
- For the main comparison, each constrained method runs on the original vanilla failure set. Outside that set it inherits vanilla's outcome. Pass@1 uses the entire task-by-seed population. Main-table vanilla timing uses the failure cohort. For the alternatives and the 72-task comparison, timing uses eligible error-free outputs. Milliseconds per token is 1,000 times the sum of elapsed seconds divided by the sum of decoded tokens. ReSample includes all attempts' time and counts the final attempt's tokens. Relative timing annotations use the displayed one-decimal times. Relative pass@1 annotations use the underlying pass counts.
- For the 72-task comparison, GenCor semantic analysis time subtracts parser feed time from post-generation token-checking time. ChopChop subtracts parsing time from total realizability-check time. The completeness table counts runs with at least one rejection. For TCG this uses the saved resampling count, including runs that left counters before an exception. The historical completeness aggregation counts a missing generation record as an error and a false-rejection run. Ablation timeouts count explicit 90-second timeouts.
- The analyzer profile aggregates non-timeout main-comparison runs. Freeze ratios use seed-0 Python pairs with output and without a timeout on both sides. The 510 pairs give 2.5–3.4 times the time per token and 75–90 times the analyzer calls per token at paper precision.

## Install the generation and evaluation environments

Both the Git checkout and the submission archive include the semantic parser. The setup scripts were adapted from the reviewed Linux x86-64 package. They install project-local tools under `.gencor/` and report the required system packages if any are missing.

```bash
./setup.sh
./setup.sh --check
```

Setup uses Python 3.12.11 for generation, Python 3.10.18 for Python functional evaluation, Node 22.14.0, TypeScript 6.0.3 and OCaml 5.2.1. Linux x86-64 generation dependency constraints are taken from the final experiment environment. Python-only regrading can use `./setup.sh --evaluation-only`. Generation needs a CUDA-capable GPU with enough memory for the selected model. The paper reports runs on NVIDIA A100s. Model access follows the model provider's terms. The launcher downloads the recorded revision into the Hugging Face cache and uses that revision for the run.

## Run the reviewed experiments

The reviewed selectors `table1` and `table2` correspond to final Tables 3 and 4. After setup, the original commands use the final GenCor and final data. Without `run`, this workflow reads saved programs, checks TypeScript compilation and grades the selected programs. With `run`, it generates, grades, and writes tables for the same selection. For Table 3 it regenerates Vanilla on the recorded failure list and inherits the remaining Vanilla programs. Use a new output directory for each generation run.

```bash
python3 artifact.py --tables table2 --models codellama-7b --seeds 0 --output output/saved-subset
python3 artifact.py run --tables table2 --models codellama-7b --seeds 0 --output output/fresh-subset
```

The table files include TXT, CSV and LaTeX. The reviewed table reports the number of passing programs and the population. The final paper reports pass@1 as a percentage. The grading directory contains the per-program records, summary, evaluator settings and hashes. The reviewed options include `--languages`, `--workers`, `--eval-seed`, `--device`, `--regrade`, `--pass-results`, and `--data` for a native snapshot containing a manifest. The following commands grade a selection and then reuse its summary.

```bash
./paper-pass --language typescript --tables table2 --models codellama-7b --seeds 0 --output output/grades-ts
./paper-tables --languages typescript --tables table2 --models codellama-7b --seeds 0 --pass-results output/grades-ts/summary.json --output output/graded-subset
```

The bundled observations identify the saved program, final outcome and available measurements. The reviewed commands expand the selected cases into a temporary directory. Measurements absent from the archive remain empty.

## Completeness and ablation

Use `table5` for completeness and `table6` for ablations. The same model, language and seed selectors apply to all tables. The following commands select the recorded observations and rerun the corresponding experiments on GPU.

```bash
python3 artifact.py --recorded --tables table5 table6 --models codellama-7b --seeds 0 --output output/additional
python3 artifact.py run --tables table5 table6 --models codellama-7b --seeds 0 --output output/fresh-additional
```

Table 5 counts target errors and false rejections. Table 6 counts target errors for GenCor and Policy B and compares timeouts with Freeze OFF on seed 0. The runner reads the ordered task list for each configuration. These tables use the checker outcomes and generation counters. Functional grading applies to Tables 3 and 4.

To rerun all four tables, use a new output directory. The runner uses the model revisions and prompts recorded in the archive. The generation timeout is 90 seconds. Temperature, top-p and the repetition penalty are 1.0.

```bash
python3 artifact.py run --tables table1 table2 table5 table6 --output output/full
```

The table values are in `output/full/tables/paper-values.json`. The generated programs and native run manifest are in `output/full/data/`. To regrade an earlier run, pass that directory with `--data` and use the same model, seed, language and table selection. For example, the following command reads the TypeScript comparison run from the earlier `fresh-subset` example.

```bash
python3 artifact.py --data output/fresh-subset/data --tables table2 --models codellama-7b --seeds 0 --regrade --output output/regraded-subset
```

The Python and OCaml functional tests have a 12-second time limit per program. The TypeScript functional tests use a 5-second limit. The Python evaluator seeds each task process with 0 by default.

## Run the native tools

After setup, `./gencor-run --help`, `./tcg-run --help` and `./chopchop-run --help` list the options for each driver. GenCor accepts `-i` followed by a case-sensitive task ID. The paper uses these benchmark and checker arguments.

| Language | Benchmark | GenCor checker |
| --- | --- | --- |
| Python | `-b bigcodebench-hard` | `-c uv_open ummac ai` |
| OCaml | `-b all_in_one_v2.4` | `-c uv_open ummac kind` |
| TypeScript | `-b humaneval-mbpp-ts` | `-c sem_type` |

## Version provenance

The saved observations are the evidence for the final manuscript. The Python/OCaml GenCor generation used source revision `7267cc41`. The TypeScript GenCor run corresponds to `2046aa05`. The later integration at `2bccf515` brought these paths and the Freeze OFF checker together. The package is based on the identical implementation tree on main at `5481d46d`. The saved results predate that integration. Timings, borderline timeouts and sampled programs can vary across fresh runs.

The bundled semantic parser in `tools/gencor/sem-lark/` contains the runtime sources and license from the reviewed package. Its `lark/` tree matches the pinned sem-lark revision `41f65ed9`.

The reviewed repository at `86bf580d` supplied the benchmark inputs, installers, functional graders, and comparison tools. The bundled ChopChop driver includes the timing instrumentation used for the final experiment. Source code, observations and table references in this package are versioned together. [Reviewed repository](https://github.com/pslhy/gencor-artifact/tree/86bf580d0fde3e57b35994c6ddc3ff05c4064ce5) · [GenCor](https://github.com/pslhy/gencor) · [TCG](https://github.com/eth-sri/type-constrained-code-generation) · [ChopChop](https://github.com/large-loris-models/chopchop)
