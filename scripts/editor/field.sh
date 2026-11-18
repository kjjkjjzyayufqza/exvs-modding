#!/usr/bin/env bash
# field.sh "<field label>" "<value>": set the decimal input of a labelled field card (Param, ID table) and commit it.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
want="$(printf '%s' "$1" | node -e 'process.stdin.on("data",d=>process.stdout.write(JSON.stringify(String(d))))')"
val="$(printf '%s' "$2" | node -e 'process.stdin.on("data",d=>process.stdout.write(JSON.stringify(String(d))))')"
node "$here/bridge.mjs" "
const cards = [...document.querySelectorAll('div')].filter((d) => d.querySelectorAll('input').length === 2 && d.innerText.split('\n').filter(Boolean)[0] === $want && d.getBoundingClientRect().width > 0);
const card = cards[cards.length - 1];
if (!card) return 'not found';
const el = card.querySelector('input');
el.scrollIntoView({ block: 'center' });
el.focus();
Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, $val);
el.dispatchEvent(new Event('input', { bubbles: true }));
el.dispatchEvent(new Event('change', { bubbles: true }));
el.blur();
return el.value;
"
