"""Expose the experiment's model revision to native drivers that load 'main'."""
import os
import sys
from pathlib import Path

from huggingface_hub import snapshot_download

model, revision = sys.argv[1:]
snapshot = Path(snapshot_download(model, revision=revision, token=os.environ.get("HF_ACCESS_TOKEN"),
                                  allow_patterns=["*.json", "*.safetensors", "*.bin", "*.model", "*.txt", "*.py",
                                                  "*.tiktoken"], ignore_patterns=["original/*", "*.gguf"]))
if snapshot.name != revision:
    raise ValueError(f"Expected {revision}, obtained {snapshot}")
cache = Path(__file__).resolve().parents[1] / ".gencor/model-revisions" / revision
repo = cache / ("models--" + model.replace("/", "--"))
(repo / "refs").mkdir(parents=True, exist_ok=True)
(repo / "snapshots").mkdir(exist_ok=True)
link = repo / "snapshots" / revision
try:
    link.symlink_to(snapshot.resolve(), target_is_directory=True)
except FileExistsError:
    if link.resolve() != snapshot.resolve():
        raise
ref = repo / "refs" / ("main." + str(os.getpid()))
ref.write_text(revision)
ref.replace(repo / "refs/main")
print(cache)
