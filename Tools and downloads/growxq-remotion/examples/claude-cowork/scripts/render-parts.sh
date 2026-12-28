#!/bin/bash
# renders Part1..Part12 (or the numbers given) into Parts/
ROOT="$(cd "$(dirname "$0")/.." && pwd -W)"
TOOLS="$(cd "$ROOT/../.." && pwd -W)"
mkdir -p "$ROOT/scratch" "$ROOT/Parts"
cd "$TOOLS" || exit 1
for n in ${@:-1 2 3 4 5 6 7 8 9 10 11 12}; do
  ok=0
  for try in 1 2 3; do
    npx remotion render "$ROOT/src/index.tsx" Part$n "$ROOT/scratch/part$n.mp4" --config "$ROOT/scripts/remotion.config.js" --public-dir "$ROOT/public" --codec h264 --crf 17 --timeout 180000 --concurrency 4 > "$ROOT/scratch/render-part$n.log" 2>&1 && { ok=1; break; }
    echo "part$n retry $try"
  done
  [ $ok = 1 ] || { echo "part$n FAILED"; continue; }
  ffmpeg -v error -y -i "$ROOT/scratch/part$n.mp4" -c:v copy -af "volume=2dB,alimiter=limit=0.89:level=false" -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$ROOT/Parts/part$n.mp4" && echo "part$n done"
done
echo "ALL DONE"
