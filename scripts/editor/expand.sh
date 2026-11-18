#!/usr/bin/env bash
# expand.sh "<tree label>": open a folder in a file tree by clicking the chevron at the start of its row.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
want="$(printf '%s' "$1" | node -e 'process.stdin.on("data",d=>process.stdout.write(JSON.stringify(String(d))))')"
pos="$(node "$here/bridge.mjs" "
const all = [...document.querySelectorAll('body *')].filter((e) => (e.innerText ?? '').trim() === $want && e.getBoundingClientRect().width > 0);
let el = all.filter((e) => !all.some((o) => o !== e && e.contains(o)))[0];
if (!el) return null;
el.scrollIntoView({ block: 'center' });
let row = el;
while (row.parentElement && !row.parentElement.querySelector('svg')) row = row.parentElement;
const svg = row.parentElement?.querySelector('svg.lucide-chevron-right, svg.lucide-chevron-down') ?? row.parentElement?.querySelector('svg');
if (!svg) return null;
const r = svg.getBoundingClientRect();
return Math.round((r.left + r.width / 2) * devicePixelRatio) + ' ' + Math.round((r.top + r.height / 2) * devicePixelRatio);
")"
[ "$pos" = "null" ] && { echo "not found: $1"; exit 1; }
read -r x y <<<"$(echo "$pos" | tr -d '"')"
DISPLAY=:99 xdotool mousemove "$x" "$y" click 1
