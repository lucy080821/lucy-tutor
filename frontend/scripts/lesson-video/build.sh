#!/bin/bash
# bash build.sh ten.mp4 : dựng đủ hình + tiếng (sau khi chạy timeline.py)
set -e; cd "$(dirname "$0")"; mkdir -p out
node render.js events; python3 mix.py & M=$!
N=$(python3 -c "import json;print(int(json.load(open('timeline.json'))['dur']*25))"); C=6
for i in $(seq 0 $((C-1))); do echo "$((N*i/C)) $((N*(i+1)/C)) out/p$i.mp4"; done | xargs -P4 -L1 node render.js video
wait $M; for i in $(seq 0 $((C-1))); do echo "file 'p$i.mp4'"; done > out/l.txt
ffmpeg -y -v error -f concat -safe 0 -i out/l.txt -i mix.m4a -c copy -shortest -movflags +faststart "$1"
