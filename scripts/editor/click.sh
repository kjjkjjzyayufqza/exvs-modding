#!/usr/bin/env bash
# click.sh "<exact visible text or placeholder>" [nth]: click the innermost visible element that matches.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
want="$(printf '%s' "$1" | node -e 'process.stdin.on("data",d=>process.stdout.write(JSON.stringify(String(d))))')"
pos="$(node "$here/bridge.mjs" "
const all = [...document.querySelectorAll('body *')].filter((e) => {
  if ((e.innerText ?? '').trim() !== $want && e.placeholder !== $want) return false;
  const r = e.getBoundingClientRect();
  return r.width > 0 && r.height > 0;
});
const el = all.filter((e) => !all.some((o) => o !== e && e.contains(o)))[${2:-0}];
if (!el) return null;
el.scrollIntoView({ block: 'center', inline: 'center' });
const r = el.getBoundingClientRect();
return Math.round((r.left + r.width / 2) * devicePixelRatio) + ' ' + Math.round((r.top + r.height / 2) * devicePixelRatio);
")"
[ "$pos" = "null" ] && { echo "not found: $1"; exit 1; }
read -r x y <<<"$(echo "$pos" | tr -d '"')"
DISPLAY=:99 xdotool mousemove "$x" "$y" click 1
