#!/bin/bash
# YouTube braucht ein Video: Standbild + Audio.  Aufruf: ./make_video.sh cover.png folge-01.mp3 folge-01.mp4
ffmpeg -y -loop 1 -framerate 2 -i "$1" -i "$2" -c:v libx264 -tune stillimage -pix_fmt yuv420p \
  -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2" \
  -c:a aac -b:a 192k -shortest "$3"
