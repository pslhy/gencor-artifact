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
python3 artifact.py --recorded --output output/paper
```

The command writes `output/paper/paper-values.json` and checks all 264 values against the paper.

The original selector `table1` corresponds to Table 3 in the final paper. After setup, use the first command to grade saved programs on CPU or the second to regenerate and grade all four models and five seeds on a GPU.

```bash
python3 artifact.py --tables table1 --output output/table3
python3 artifact.py run --tables table1 --output output/full-table3
```

For one model and seed, use the following command.

```bash
python3 artifact.py run --tables table1 --models codellama-7b --seeds 0 --output output/rerun-table3
```

## Comparison with ChopChop (Table 4 in the paper)

The same CPU command includes Table 4. The reviewed workflow uses `table2` for this 72-task TypeScript comparison. To generate, grade, and tabulate both methods for all four models and five seeds, run this command on a GPU.

```bash
python3 artifact.py run --tables table2 --output output/full-table4
```

For one model and seed, use the following command.

```bash
python3 artifact.py run --tables table2 --models codellama-7b --seeds 0 --output output/rerun-table4
```

The example writes `output/rerun-table4/tables/table2.txt`, with CSV, LaTeX, and case records in the same directory.

## Completeness and Ablation (Tables 5 and 6 in the paper)

Use the same table selectors for the preservation and false rejection experiment (Table 5) and the Python Policy B and Freeze OFF ablations (Table 6).

```bash
python3 artifact.py --recorded --tables table5 table6 --output output/additional
python3 artifact.py run --tables table5 table6 --models codellama-7b --seeds 0 --output output/rerun-additional
```

The second command runs the selected experiments on a GPU and writes `output/rerun-additional/tables/paper-values.json`.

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
