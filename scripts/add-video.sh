#!/usr/bin/env bash
# Usage: scripts/add-video.sh <slug> <raw video> [still at second, default 60]
# Makes public/v/<slug>.mp4 (1080p so screen text stays sharp, web ready,
# loudness levelled) and public/v/<slug>.jpg (the still before play), then
# prints the length.
set -euo pipefail
slug="$(echo "$1" | tr '[:upper:]' '[:lower:]')"; src="$2"; at="${3:-60}"
cd "$(dirname "$0")/.."
mkdir -p public/v
ffmpeg -y -i "$src" -vf "scale=-2:1080" -c:v libx264 -preset slow -crf 22 \
  -c:a aac -b:a 128k -af loudnorm=I=-16:TP=-1.5:LRA=11 -movflags +faststart \
  "public/v/$slug.mp4"
ffmpeg -y -ss "$at" -i "public/v/$slug.mp4" -frames:v 1 -q:v 2 "public/v/$slug.jpg"
secs=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "public/v/$slug.mp4" | cut -d. -f1)
printf 'Done. Length: %d:%02d  Size: %s\n' $((secs/60)) $((secs%60)) "$(du -h "public/v/$slug.mp4" | cut -f1)"
echo "Now add '$slug' to src/content/personal-videos.ts"
