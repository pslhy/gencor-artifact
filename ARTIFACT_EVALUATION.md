# POPL 2027 Artifact Evaluation

The [README](README.md) lists the commands to reproduce Tables 3–6 on CPU and rerun the experiments on GPU. From the repository root, run the following command to check the recorded results with Python 3.8 or later.

```bash
python3 artifact.py --recorded --output output/paper
```

To regrade saved programs for Table 4 and reuse the grading summary, run the following commands after setup. Use a new output directory for the grading run.

```bash
./paper-pass --language typescript --tables table2 --models codellama-7b --seeds 0 --output output/grades-ts
./paper-tables --languages typescript --tables table2 --models codellama-7b --seeds 0 --pass-results output/grades-ts/summary.json --output output/graded-subset
```

The Python and OCaml GenCor experiments used revision `7267cc41`, and the TypeScript GenCor experiments used `2046aa05`. Revision `2bccf515` integrated these implementations and the Freeze OFF checker.

The [original review instructions](https://github.com/pslhy/gencor-artifact/blob/86bf580d0fde3e57b35994c6ddc3ff05c4064ce5/ARTIFACT_EVALUATION.md) are available with the corresponding code and results at the reviewed commit.
