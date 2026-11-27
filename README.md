# Artifact for "When to Analyze: Attribute-Guided Semantic Filtering for Constrained Decoding"

This package contains the GenCor implementation and the experimental data for the camera-ready paper.

## Setup

Reproducing Tables 3–6 from the saved results requires only Python 3.8 or later.

```bash
git clone https://github.com/pslhy/gencor-artifact.git
cd gencor-artifact
```

For code generation and functional testing from source, run the following commands on Linux x86-64. Generation also requires a CUDA-capable GPU with enough memory for the selected model.

```bash
./setup.sh
./setup.sh --check
```

### Using the supplied Docker image

Requires NVIDIA Container Toolkit for GPU access.

```bash
docker load --input gencor-artifact.tar.gz
mkdir -p output
docker run --rm -it --gpus device=0 \
  -v "$PWD/output:/opt/gencor-artifact/output" \
  -v gencor-huggingface:/opt/huggingface \
  gencor-artifact:latest bash
```

Run the commands below inside the container if you are using Docker.

## Effectiveness and Overhead of GenCor (Table 3 in the paper)

Generate Tables 3–6 from the saved results on CPU with one command.

```bash
python3 artifact.py tables --check --output tables.json
```

The command writes `tables.json` and checks all 264 values. Inside the container, use `--output output/tables.json` to keep the file in the mounted directory.

Generate new programs for the full Table 3 experiment (4 models, 5 seeds) on a GPU.

```bash
python3 artifact.py run --experiment main --output output/full-table3
```

For one model and seed, use the following command.

```bash
python3 artifact.py run --experiment main --model codellama-7b --seed 0 --output output/rerun-table3
```

## Comparison with ChopChop (Table 4 in the paper)

The same CPU command includes Table 4. To generate new programs with both methods on the 72 TypeScript tasks, run the full experiment (4 models, 5 seeds) on a GPU.

```bash
python3 artifact.py run --experiment chopchop --output output/full-table4
```

For one model and seed, use the following command.

```bash
python3 artifact.py run --experiment chopchop --model codellama-7b --seed 0 --output output/rerun-table4
```

## Completeness and Ablation (Tables 5 and 6 in the paper)

The CPU command above also reproduces preservation and false rejection on Vanilla outputs with no target error (Table 5), and the Python Policy B and Freeze OFF experiments (Table 6).

The [reproduction guide](REPRODUCTION.md) gives the commands to grade generated programs, rebuild the tables from a full rerun, and reproduce the profiling measurements. The saved results are in `data/camera-ready/` and the benchmark tasks and unit tests are in `data/paper/datasets/`. The [reviewed revision](https://github.com/pslhy/gencor-artifact/tree/86bf580d0fde3e57b35994c6ddc3ff05c4064ce5) contains the original evaluation instructions.

## Running GenCor on Other Tasks

Use or adapt the [Python](examples/python.json), [OCaml](examples/ocaml.json),
or [TypeScript](examples/typescript.json) JSON examples:

```bash
python3 gencor-run --benchmark-json examples/python.json \
  -l python -c name -m codellama/CodeLlama-7b-Instruct-hf \
  -s 0 -d 0 -t 90 -o output/custom -x demo
```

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
