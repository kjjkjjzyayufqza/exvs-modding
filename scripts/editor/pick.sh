#!/usr/bin/env bash
# pick.sh "<path>" ["<path>"...]: answer the next open or save dialogs with these paths, in order. GTK pickers do not respond on Xvfb.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
paths="$(node -e 'process.stdout.write(JSON.stringify(process.argv.slice(1)))' "$@")"
node "$here/bridge.mjs" "
if (!window.__pickQueue) {
  window.__pickQueue = [];
  // Tauri sends each command as a fetch to ipc://; only dialog open and save requests are answered here.
  const realFetch = window.fetch.bind(window);
  window.fetch = (input, init) => {
    const url = typeof input === 'string' ? input : input.url;
    if (window.__pickQueue.length && /plugin:dialog\|(open|save)/.test(decodeURIComponent(url))) {
      const v = window.__pickQueue.shift();
      return Promise.resolve(new Response(JSON.stringify(v), { headers: { 'Tauri-Response': 'ok', 'Content-Type': 'application/json' } }));
    }
    return realFetch(input, init);
  };
}
window.__pickQueue.push(...$paths);
return 'queued: ' + window.__pickQueue.join(', ');
"
