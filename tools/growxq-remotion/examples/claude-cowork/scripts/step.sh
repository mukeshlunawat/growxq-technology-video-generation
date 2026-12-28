#!/bin/bash
# usage: step.sh <shot.png> '<powershell step>'   sends one step to the running take driver, then screenshots
P="$(cd "$(dirname "$0")/.." && pwd -W)"
C="$P/scratch/cmd"
n=$(ls "$C"/[0-9][0-9][0-9].ps1 2>/dev/null | wc -l); n=$((n+1)); f="$C/$(printf '%03d' $n).ps1"
printf '%s\n' "$2" > "$f.tmp" && mv "$f.tmp" "$f"
for i in $(seq 1 900); do [ -f "$f.done" ] && break; sleep 0.2; done
cat "$f.done"
ffmpeg -v error -y -f gdigrab -draw_mouse 0 -i desktop -frames:v 1 "$P/scratch/$1"
