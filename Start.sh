#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
if ! command -v python3 >/dev/null; then echo "Install Python 3 first."; exit 1; fi
if ! command -v espeak-ng >/dev/null; then echo "For local English and Malay speech run sudo apt install espeak-ng"; fi
if command -v ollama >/dev/null; then
  if ! ollama list >/dev/null 2>&1; then
    echo "Starting Ollama for this session"
    ollama serve & service=$!
    trap 'kill "$service" 2>/dev/null || true' EXIT
    sleep 2
  fi
  if ! ollama show gemma3:4b >/dev/null 2>&1; then
    echo "For picture commentary run ollama pull gemma3:4b or choose another installed vision model in Studio."
  fi
else
  echo "Preview and script modes available. For AI, install Ollama from https://ollama.com/download/linux"
fi
python3 studio.py
