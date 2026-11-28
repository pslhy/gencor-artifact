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

It checks the values in Tables 3–6 and writes them to `output/paper/paper-values.json`. The profiling measurements are in `output/paper/profile.json`.

The commands below use `table1` for Table 3 and `table2` for Table 4. Use a new output directory for each GPU run.

## Effectiveness and Overhead of GenCor (Table 3 in the paper)

- Regrade the saved programs for Table 3 on CPU.

  ```bash
  python3 artifact.py --tables table1 --output output/table1
  ```

  Result: `output/table1/table1.txt`.

- Full experiment (4 models, 5 seeds, GPU).

  ```bash
  python3 artifact.py run --tables table1 --output output/full-table1
  ```

  Result: `output/full-table1/tables/table1.txt`.

- One model and seed (CodeLlama 7B, seed 0, GPU).

  ```bash
  python3 artifact.py run --tables table1 --models codellama-7b --seeds 0 --output output/rerun-table1
  ```

  Result: `output/rerun-table1/tables/table1.txt`.

## Comparison with ChopChop (Table 4 in the paper)

- Regrade the saved programs for Table 4 on CPU.

  ```bash
  python3 artifact.py --tables table2 --output output/table2
  ```

  Result: `output/table2/table2.txt`.

- Full experiment (4 models, 5 seeds, GPU).

  ```bash
  python3 artifact.py run --tables table2 --output output/full-table2
  ```

  Result: `output/full-table2/tables/table2.txt`.

- One model and seed (CodeLlama 7B, seed 0, GPU).

  ```bash
  python3 artifact.py run --tables table2 --models codellama-7b --seeds 0 --output output/rerun-table2
  ```

  Result: `output/rerun-table2/tables/table2.txt`.

## Completeness and Ablation (Tables 5 and 6 in the paper)

Table 5 measures preservation and false rejections. Table 6 compares GenCor with Policy B and Freeze OFF on Python. To rerun both experiments for CodeLlama 7B and seed 0 on a GPU, use the following command.

```bash
python3 artifact.py run --tables table5 table6 --models codellama-7b --seeds 0 --output output/additional
```

The results are in `output/additional/tables/paper-values.json`. Omit `--models` and `--seeds` to run the full configuration. Freeze OFF uses seed 0.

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
