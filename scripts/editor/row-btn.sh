#!/usr/bin/env bash
# row-btn.sh "<row text>" "<button title or icon name>" [nth]: click a button inside the smallest visible row that contains this text.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
want="$(printf '%s' "$1" | node -e 'process.stdin.on("data",d=>process.stdout.write(JSON.stringify(String(d))))')"
btn="$(printf '%s' "$2" | node -e 'process.stdin.on("data",d=>process.stdout.write(JSON.stringify(String(d))))')"
pos="$(node "$here/bridge.mjs" "
const match = (b) => b.title === $btn || b.getAttribute('aria-label') === $btn || b.innerText.trim() === $btn || [...b.querySelectorAll('svg')].some((s) => String(s.className.baseVal).includes('lucide-' + $btn));
const rows = [...document.querySelectorAll('body *')].filter((e) => e.textContent.includes($want) && e.getBoundingClientRect().width > 0 && [...e.querySelectorAll('button')].some(match));
const row = rows.filter((r) => !rows.some((o) => o !== r && r.contains(o)))[${3:-0}];
if (!row) return null;
const b = [...row.querySelectorAll('button')].find(match);
b.scrollIntoView({ block: 'center', inline: 'nearest' });
const r = b.getBoundingClientRect();
return Math.round((r.left + r.width / 2) * devicePixelRatio) + ' ' + Math.round((r.top + r.height / 2) * devicePixelRatio);
")"
[ "$pos" = "null" ] && { echo "not found: $1 / $2"; exit 1; }
read -r x y <<<"$(echo "$pos" | tr -d '"')"
DISPLAY=:99 xdotool mousemove "$x" "$y" click 1
