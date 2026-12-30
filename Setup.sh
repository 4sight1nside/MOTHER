#!/usr/bin/env bash
# Optional one-time setup on Pop!_OS / Ubuntu.
set -eu
cd "$(dirname "$0")"
if ! command -v espeak-ng >/dev/null;then
 echo "Installing eSpeak NG for local speech via apt."
 sudo apt-get install espeak-ng
fi
if ! command -v ollama >/dev/null;then
 echo "To add picture recognition, install Ollama from https://ollama.com/download/linux and run bash Setup.sh again."
 echo "Opening sample and script mode."
 exec bash Start.sh
fi
if ! ollama list >/dev/null 2>&1; then
 ollama serve & service=$!
 trap 'kill "$service" 2>/dev/null || true' EXIT
 sleep 3
fi
if ! ollama show gemma3:4b >/dev/null 2>&1;then
 echo "Downloading the default local vision model. This requires several GB."
 ollama pull gemma3:4b
fi
bash Start.sh
