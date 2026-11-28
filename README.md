# Artifact for "When to Analyze: Attribute-Guided Semantic Filtering for Constrained Decoding"

## Setup

Tested on Ubuntu 22.04 (x86_64). Reproducing the tables from the recorded results requires only Python 3.8+.

```bash
git clone https://github.com/pslhy/gencor-artifact.git
cd gencor-artifact
```

For code generation and functional testing, install the experiment environment with Bash.

```bash
./setup.sh
```

### Using the supplied Docker image

GPU access requires NVIDIA Container Toolkit.

```bash
docker load --input gencor-artifact.tar.gz
mkdir -p output
docker run --rm -it --gpus device=0 \
  -v "$PWD/output:/opt/gencor-artifact/output" \
  -v gencor-huggingface:/opt/huggingface \
  gencor-artifact:latest bash
```

If using Docker, run the commands below inside the container.

## Reproduce Tables 3–6 from the recorded results

The [saved results](data/paper/results/) are organized by table, language, model, method, and seed. Open a task’s source file and the JSON file beside it to inspect its generated program and execution log. The `observations.csv` files contain the per-task measurements used in the paper, including outcomes for tasks with no saved program. For Python configurations with both `vanilla/` and `vanilla-full/`, the former shows the target-error subset of the full run.

From the repository root, run the following command on CPU.

```bash
python3 artifact.py --recorded --output output/paper
```

The command checks and prints Tables 3–6 and saves them as `table3.txt`, `table4.txt`, `table5.txt`, and `table6.txt` in `output/paper/`. The same directory contains CSV and LaTeX versions of each table, the combined values in `paper-values.json`, and the profiling measurements in `profile.json`.

Use a new output directory for each GPU run.

## Effectiveness and Overhead of GenCor (Table 3 in the paper)

- Regrade the saved programs for Table 3 on CPU.

  ```bash
  python3 artifact.py --tables table3 --output output/table3
  ```

  Result: `output/table3/table3.txt`.

- Full experiment (4 models, 5 seeds, GPU).

  ```bash
  python3 artifact.py run --tables table3 --output output/full-table3
  ```

  Result: `output/full-table3/tables/table3.txt`.

- One model and seed (CodeLlama 7B, seed 0, GPU).

  ```bash
  python3 artifact.py run --tables table3 --models codellama-7b --seeds 0 --output output/rerun-table3
  ```

  Result: `output/rerun-table3/tables/table3.txt`.

## Comparison with ChopChop (Table 4 in the paper)

- Regrade the saved programs for Table 4 on CPU.

  ```bash
  python3 artifact.py --tables table4 --output output/table4
  ```

  Result: `output/table4/table4.txt`.

- Full experiment (4 models, 5 seeds, GPU).

  ```bash
  python3 artifact.py run --tables table4 --output output/full-table4
  ```

  Result: `output/full-table4/tables/table4.txt`.

- One model and seed (CodeLlama 7B, seed 0, GPU).

  ```bash
  python3 artifact.py run --tables table4 --models codellama-7b --seeds 0 --output output/rerun-table4
  ```

  Result: `output/rerun-table4/tables/table4.txt`.

## Completeness and Ablation (Tables 5 and 6 in the paper)

Table 5 measures preservation and false rejections. Table 6 compares GenCor with Policy B and Freeze OFF on Python. Run the following commands to generate the two tables from the saved measurements on CPU.

```bash
python3 artifact.py --tables table5 --output output/table5
python3 artifact.py --tables table6 --output output/table6
```

Each command prints its table and saves it to `output/table5/table5.txt` or `output/table6/table6.txt`, respectively.

To rerun both experiments for CodeLlama 7B and seed 0 on a GPU, use the following command.

```bash
python3 artifact.py run --tables table5 table6 --models codellama-7b --seeds 0 --output output/additional
```

The command prints both tables and writes `table5.txt`, `table6.txt`, and `paper-values.json` under `output/additional/tables/`. Select just `--tables table5` or `--tables table6` to produce either table separately. Omit `--models` and `--seeds` to run the full configuration. Freeze OFF uses seed 0.

## Running GenCor on Other Tasks

Use or adapt the [Python](examples/python.json), [OCaml](examples/ocaml.json),
or [TypeScript](examples/typescript.json) JSON examples:

```bash
python3 gencor-run --benchmark-json examples/python.json \
  -l python -c name -m codellama/CodeLlama-7b-Instruct-hf \
  -s 0 -d 0 -t 90 -o output/custom -x demo
```

On its first run, GenCor may exit with status 42 while constructing the parser. If this happens, rerun the same command. The experiment driver (`artifact.py run`) retries this step automatically.

For OCaml or TypeScript, change the JSON path and use `-l ocaml -c name` or
`-l typescript -c type`, respectively. Results are saved under `output/custom/`.

## Reproducibility

Fixed seeds do not guarantee identical outputs across GPU hardware or
CUDA/PyTorch versions ([PyTorch’s reproducibility notes](https://docs.pytorch.org/docs/stable/notes/randomness.html)).
Reruns may differ in error counts, pass@1, runtime, and timeouts.

## Acknowledgements

We thank the authors of
[Type-Constrained Code Generation with Language Models](https://github.com/eth-sri/type-constrained-code-generation)
and [ChopChop](https://github.com/large-loris-models/chopchop) for sharing their
implementations. We adapted both to match our vanilla generation settings,
so configuration differences do not hide errors observed in vanilla.

GenCor contributors license their original work under the [MIT License](LICENSE). Bundled third-party code and benchmark materials retain their original license terms.
