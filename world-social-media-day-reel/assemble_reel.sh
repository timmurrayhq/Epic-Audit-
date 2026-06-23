#!/usr/bin/env bash
# Thin wrapper around assemble_reel.py.
# Usage:
#   ./assemble_reel.sh                 # no music
#   MUSIC=track.mp3 ./assemble_reel.sh # with a licensed music bed (ducked under VO)
set -euo pipefail
cd "$(dirname "$0")"

if ! command -v ffmpeg >/dev/null 2>&1; then
  echo "ffmpeg not found. Install it first:"
  echo "  macOS:        brew install ffmpeg"
  echo "  Debian/Ubuntu: sudo apt-get install -y ffmpeg"
  exit 1
fi

python3 assemble_reel.py
