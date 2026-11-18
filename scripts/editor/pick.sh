#!/usr/bin/env bash
# pick.sh "<path>": answer the next file or folder picker with this path. GTK pickers do not respond on Xvfb.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
p="$(printf '%s' "$1" | node -e 'process.stdin.on("data",d=>process.stdout.write(JSON.stringify(String(d))))')"
node "$here/bridge.mjs" "
if (!window.__pickPatched) {
  // Tauri sends each command as a fetch to ipc://; only the dialog open request is answered here.
  const realFetch = window.fetch.bind(window);
  window.fetch = (input, init) => {
    const url = typeof input === 'string' ? input : input.url;
    if (window.__nextPick !== undefined && decodeURIComponent(url).includes('plugin:dialog|open')) {
      const v = window.__nextPick; window.__nextPick = undefined;
      return Promise.resolve(new Response(JSON.stringify(v), { headers: { 'Tauri-Response': 'ok', 'Content-Type': 'application/json' } }));
    }
    return realFetch(input, init);
  };
  window.__pickPatched = true;
}
window.__nextPick = $p;
return 'next pick: ' + window.__nextPick;
"
