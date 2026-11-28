# Artifact for "When to Analyze: Attribute-Guided Semantic Filtering for Constrained Decoding"

## Setup

Tested on Ubuntu 22.04 (x86_64), with an NVIDIA RTX A6000 (48 GB VRAM) for 7B models.
CodeLlama 34B needs about 68 GB for weights alone, plus runtime GPU memory.
Requires Bash and Python 3.8+.

```bash
git clone https://github.com/pslhy/gencor-artifact.git
cd gencor-artifact
```

For generation or regrading:

```bash
./setup.sh
```

### Using the supplied Docker image

The Docker archive is 5.35 GB; the loaded image is 13.31 GB. Model downloads need additional disk space (about 13 GB for CodeLlama 7B).
GPU access requires NVIDIA Container Toolkit; omit `--gpus device=0` for CPU-only use.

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

Tabulate the [recorded results](data/paper/results/) on CPU using only Python 3.8+:

```bash
python3 artifact.py --recorded --output output/paper
```

Checks and prints Tables 3–6, saving `table3.txt` through `table6.txt` in `output/paper/`.
CSV, LaTeX, `paper-values.json`, and `profile.json` are also saved there.

Use a new output directory for each GPU run.

## Table 3: Effectiveness and Overhead of GenCor

Table 3 reruns the original vanilla target-error cases; saved vanilla programs are reused elsewhere.

- Regrade saved programs (CPU).

  ```bash
  python3 artifact.py --tables table3 --output output/table3
  ```

  Result: `output/table3/table3.txt`.

- All 4 models and 5 seeds (GPU).

  ```bash
  python3 artifact.py run --tables table3 --output output/full-table3
  ```

  Result: `output/full-table3/tables/table3.txt`.

- CodeLlama 7B, seed 0 (GPU).

  ```bash
  python3 artifact.py run --tables table3 --models codellama-7b --seeds 0 --output output/rerun-table3
  ```

  Result: `output/rerun-table3/tables/table3.txt`.

## Table 4: Comparison with ChopChop

- Regrade saved programs (CPU).

  ```bash
  python3 artifact.py --tables table4 --output output/table4
  ```

  Result: `output/table4/table4.txt`.

- All 4 models and 5 seeds (GPU).

  ```bash
  python3 artifact.py run --tables table4 --output output/full-table4
  ```

  Result: `output/full-table4/tables/table4.txt`.

- CodeLlama 7B, seed 0 (GPU).

  ```bash
  python3 artifact.py run --tables table4 --models codellama-7b --seeds 0 --output output/rerun-table4
  ```

  Result: `output/rerun-table4/tables/table4.txt`.

## Table 5: Completeness

Table 5 covers the remaining cases, completing benchmark coverage for GenCor and Type-Constrained Code Generation (TypeScript).

- Aggregate saved results (CPU).

  ```bash
  python3 artifact.py --tables table5 --output output/table5
  ```

  Result: `output/table5/table5.txt`.

- All 4 models and 5 seeds (GPU).

  ```bash
  python3 artifact.py run --tables table5 --output output/full-table5
  ```

  Result: `output/full-table5/tables/table5.txt`.

- CodeLlama 7B, seed 0 (GPU).

  ```bash
  python3 artifact.py run --tables table5 --models codellama-7b --seeds 0 --output output/rerun-table5
  ```

  Result: `output/rerun-table5/tables/table5.txt`.

## Table 6: Ablation

Python only. Freeze OFF uses seed 0 only.

- Aggregate saved results (CPU).

  ```bash
  python3 artifact.py --tables table6 --output output/table6
  ```

  Result: `output/table6/table6.txt`.

- All 4 models and 5 seeds (GPU).

  ```bash
  python3 artifact.py run --tables table6 --output output/full-table6
  ```

  Result: `output/full-table6/tables/table6.txt`.

- CodeLlama 7B, seed 0 (GPU).

  ```bash
  python3 artifact.py run --tables table6 --models codellama-7b --seeds 0 --output output/rerun-table6
  ```

  Result: `output/rerun-table6/tables/table6.txt`.

## Running GenCor on Other Tasks

Use or adapt the [Python](examples/python.json), [OCaml](examples/ocaml.json),
or [TypeScript](examples/typescript.json) JSON examples:

```bash
python3 gencor-run --benchmark-json examples/python.json \
  -l python -c name -m codellama/CodeLlama-7b-Instruct-hf \
  -s 0 -d 0 -t 90 -o output/custom -x demo
```

Exit status 42: rerun the command (`artifact.py run` retries automatically).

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
