#!/usr/bin/env bash
# tab.sh "<tab label>" [nth]: activate a tab. Radix tabs switch on pointerdown, which a synthetic click does not send.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
want="$(printf '%s' "$1" | node -e 'process.stdin.on("data",d=>process.stdout.write(JSON.stringify(String(d))))')"
node "$here/bridge.mjs" "
const tab = [...document.querySelectorAll('[role=tab]')].filter((e) => (e.innerText.trim() === $want || e.innerText.trim().split(/\s/)[0] === $want) && e.getBoundingClientRect().width > 0)[${2:-0}];
if (!tab) return 'not found';
tab.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0 }));
tab.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
tab.click();
return tab.getAttribute('data-state');
"
