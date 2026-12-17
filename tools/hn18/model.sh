#!/usr/bin/env bash
set -euo pipefail
cd "$RUNNER_TEMP"
curl -fsSL --retry 2 https://github.com/ollama/ollama/releases/download/v0.40.23/ollama-linux-amd64.tar.zst -o ollama.zst
echo 'fbf188459b018a528cfac8b6b0c084bf090999a4d68e7508d74cc714b30b5963  ollama.zst' | sha256sum -c -
tar --zstd -xf ollama.zst --exclude='*cuda*' --exclude='*rocm*' --exclude='*vulkan*'
rm ollama.zst
export PATH="$PWD/bin:$PATH" OLLAMA_NO_CLOUD=1
ollama serve >server.log 2>&1 &
trap 'kill "$!" || true' EXIT
for i in {1..30}; do if curl -fsS http://localhost:11434/api/version; then break; fi; sleep 1; done
for model in qwen3.5:4b gemma4:e4b; do
ollama pull "$model" >pull.log 2>&1 || { tail -c 350 pull.log; exit 1; }
done
cd "$GITHUB_WORKSPACE"
"$@"
