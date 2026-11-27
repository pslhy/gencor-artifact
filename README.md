# Artifact for "When to Analyze: Attribute-Guided Semantic Filtering for Constrained Decoding"

This package contains the GenCor implementation and the experimental data for the camera-ready paper.

## Reproduce Tables 3–6

Clone the repository and run the table check with Python 3.8 or later. It uses the Python standard library and runs on CPU.

```bash
git clone https://github.com/pslhy/gencor-artifact.git
cd gencor-artifact
python3 artifact.py tables --check --output tables.json
```

The command recomputes and checks 264 values from the saved results. The final programs, per-task outcomes, timings and model settings are in `data/camera-ready/`. The benchmark tasks and unit tests are in `data/paper/datasets/`.

See the [reproduction guide](REPRODUCTION.md) for commands to regrade saved programs, repeat the GPU experiments, and reproduce the profiling measurements. The [reviewed revision](https://github.com/pslhy/gencor-artifact/tree/86bf580d0fde3e57b35994c6ddc3ff05c4064ce5) contains the data and instructions used during artifact evaluation.

## Setup for generation and functional testing

Run the following commands on Linux x86-64. Generating new programs also requires a CUDA-capable GPU with enough memory for the selected model.

```bash
./setup.sh
./setup.sh --check
```

To build the camera-ready Docker image from this checkout and use a GPU with the NVIDIA Container Toolkit, use the following commands.

```bash
docker build -t gencor-artifact:camera-ready .
mkdir -p output
docker run --rm -it --gpus device=0 \
  -v "$PWD/output:/opt/gencor-artifact/output" \
  -v gencor-huggingface:/opt/huggingface \
  gencor-artifact:camera-ready bash
```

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
