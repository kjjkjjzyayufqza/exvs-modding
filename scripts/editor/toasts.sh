#!/usr/bin/env bash
# toasts.sh [clear]: print every toast seen since the recorder was installed. The first call installs it.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
node "$here/bridge.mjs" "
if (!window.__toastLog) {
  window.__toastLog = [];
  new MutationObserver(() => {
    for (const t of document.querySelectorAll('[data-sonner-toast]')) {
      const text = t.innerText.replace(/\n+/g, ' | ').trim();
      if (text && !t.__logged) { t.__logged = true; window.__toastLog.push(text); }
    }
  }).observe(document.body, { childList: true, subtree: true });
}
const out = window.__toastLog.slice();
if ('${1:-}' === 'clear') window.__toastLog.length = 0;
return out;
"
