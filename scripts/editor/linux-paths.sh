#!/usr/bin/env bash
# linux-paths.sh: rewrite Windows-style paths in the editor's IPC to forward slashes. Linux test runs only.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
node "$here/bridge.mjs" "
if (window.__linuxPaths) return 'already on';
// The editor joins paths with backslashes (fine on Windows). On Linux that names a single odd file.
const fix = (s) => (typeof s === 'string' && /^[\\\\/]/.test(s) && s.includes('\\\\') && !s.includes('\\n')) ? s.replace(/\\\\/g, '/') : s;
const walk = (v) => Array.isArray(v) ? v.map(walk) : (v && typeof v === 'object') ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)])) : fix(v);
const realFetch = window.fetch.bind(window);
window.fetch = (input, init) => {
  let url = typeof input === 'string' ? input : input.url;
  if (url.startsWith('ipc:') || url.startsWith('http://ipc.localhost')) {
    const h = new Headers(init && init.headers);
    if ((h.get('Content-Type') || '').includes('json') && typeof init.body === 'string') {
      try { init = { ...init, body: JSON.stringify(walk(JSON.parse(init.body))) }; } catch {}
    }
  } else if (url.includes('%5C') && (url.startsWith('asset:') || url.startsWith('http://asset.localhost'))) {
    input = url.replace(/%5C/gi, '%2F');
  }
  return realFetch(input, init);
};
window.__linuxPaths = true;
return 'on';
"
