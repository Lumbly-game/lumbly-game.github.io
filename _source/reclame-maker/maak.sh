#!/bin/bash
# maak.sh <naam>...  : spec/<naam>.json -> klaar/<naam>.mp4 en klaar/<naam>.png (overzicht, 1 beeld per seconde)
cd "$(dirname "$0")"; export MODELS=${MODELS:-$PWD/models}; mkdir -p klaar; PY=$MODELS/v/bin/python
een(){ n=$1; W=werk/$n; mkdir -p $W; rm -f klaar/$n.mp4; { echo "== $n"; $PY stem.py spec/$n.json $W 2>/dev/null && node beeld.js spec/$n.json $W && $PY mix.py $W && ffmpeg -y -loglevel error -i $W/v.mp4 -i $W/a.wav -c:v copy -af loudnorm=I=-15:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 160k -map_metadata -1 -movflags +faststart klaar/$n.mp4 && ffmpeg -y -loglevel error -i klaar/$n.mp4 -vf "fps=1,scale=210:-1,tile=10x2" -frames:v 1 klaar/$n.png && ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv=p=0 klaar/$n.mp4 && echo KLAAR || echo MISLUKT; } > $W/log 2>&1; cat $W/log; }
export -f een; export PY; printf '%s\n' "$@" | xargs -P 3 -I{} bash -c 'een {}'
