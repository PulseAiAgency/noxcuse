#!/usr/bin/env bash
# « Commente ta pire excuse »: the couch Kling clip + overlays rendered from video-code/index.html.
# Usage: scripts/edit_code.sh <clips_dir with c1.mp4> <overlays_dir> <out.mp4>
set -euo pipefail
C=$1; O=$2; OUT=$3
# Kling clips are HLG tagged BT.2020: read them as SDR, composite in RGB, encode tagged BT.709.
SDR="scale=in_color_matrix=bt2020:in_range=tv,format=gbrp"
N="$SDR,fps=30,scale=1080:1920,setsar=1"
ffmpeg -y -loglevel error \
  -i "$C/c1.mp4" \
  -framerate 30 -i "$O/canape/f%04d.png" -framerate 30 -i "$O/excuses/f%04d.png" -framerate 30 -i "$O/offre/f%04d.png" \
  -framerate 30 -i "$O/regles/f%04d.png" -framerate 30 -i "$O/fin/f%04d.png" \
  -i audio/sfx-code.wav \
  -filter_complex "
  [0:v]setpts=1.25*PTS,$N,trim=0:3.2,setpts=PTS-STARTPTS,scale=w='trunc(1080*(1+0.025*t)/2)*2':h='trunc(1920*(1+0.025*t)/2)*2':eval=frame,crop=1080:1920,setsar=1[a0];
  [a0][1:v]overlay=format=gbrp[A]; [2:v]format=gbrp,setsar=1[B]; [3:v]format=gbrp,setsar=1[Cc];
  [4:v]format=gbrp,setsar=1[D]; [5:v]format=gbrp,setsar=1[E];
  [A][B][Cc][D][E]concat=n=5:v=1:a=0,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[v]" \
  -map "[v]" -map 6:a -c:v libx264 -crf 18 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a aac -b:a 192k -t 20.0 "$OUT"
