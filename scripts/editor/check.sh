#!/usr/bin/env bash
# check.sh "<text in the row>": toggle the checkbox of the first visible row (label or list item) that contains this text.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
want="$(printf '%s' "$1" | node -e 'process.stdin.on("data",d=>process.stdout.write(JSON.stringify(String(d))))')"
pos="$(node "$here/bridge.mjs" "
const boxes = [...document.querySelectorAll('[role=checkbox]')].filter((b) => b.getBoundingClientRect().width > 0);
const box = boxes.find((b) => { let p = b.parentElement; for (let i = 0; i < 3 && p; i++, p = p.parentElement) { if (p.querySelectorAll('[role=checkbox]').length > 1) return false; if (p.innerText.includes($want)) return true; } return false; });
if (!box) return null;
box.scrollIntoView({ block: 'center' });
const r = box.getBoundingClientRect();
return Math.round((r.left + r.width / 2) * devicePixelRatio) + ' ' + Math.round((r.top + r.height / 2) * devicePixelRatio);
")"
[ "$pos" = "null" ] && { echo "not found: $1"; exit 1; }
read -r x y <<<"$(echo "$pos" | tr -d '"')"
DISPLAY=:99 xdotool mousemove "$x" "$y" click 1
