#!/usr/bin/env bash
# shot.sh <en|zh> <name> [WxH+X+Y]: capture the screen into public/shots/<locale>/<name>.webp, optionally cropped.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
out="$here/../../public/shots/$1"
mkdir -p "$out"
DISPLAY=:99 xdotool mousemove 2870 1790
sleep 0.4
tmp="$(mktemp --suffix=.png)"
DISPLAY=:99 import -window root "$tmp"
crop=(); [ -n "${3:-}" ] && crop=(-crop "$3" +repage)
convert "$tmp" "${crop[@]}" -strip -define webp:method=6 -quality 82 "$out/$2.webp"
rm -f "$tmp"
echo "$out/$2.webp"
