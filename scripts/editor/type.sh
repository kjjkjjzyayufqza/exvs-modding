#!/usr/bin/env bash
# type.sh "<placeholder>" "<text>" [nth]: set a React input's value by its placeholder.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
ph="$(printf '%s' "$1" | node -e 'process.stdin.on("data",d=>process.stdout.write(JSON.stringify(String(d))))')"
tx="$(printf '%s' "$2" | node -e 'process.stdin.on("data",d=>process.stdout.write(JSON.stringify(String(d))))')"
node "$here/bridge.mjs" "
const els = [...document.querySelectorAll('input, textarea')].filter((i) => i.placeholder === $ph && i.getBoundingClientRect().width > 0);
const el = els[${3:-0}];
if (!el) return 'not found';
const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, $tx);
el.dispatchEvent(new Event('input', { bubbles: true }));
return el.value;
"
