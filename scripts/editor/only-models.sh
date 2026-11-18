#!/usr/bin/env bash
# only-models.sh "<name part>"...: in the Unit Model Editor collection, show only the models whose path contains one of these parts.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
want="$(node -e 'process.stdout.write(JSON.stringify(process.argv.slice(1)))' "$@")"
node "$here/bridge.mjs" "
const wanted = $want;
const rows = [...document.querySelectorAll('svg.lucide-eye, svg.lucide-eye-off')]
  .map((svg) => svg.closest('button'))
  .filter((b) => b && b.getBoundingClientRect().left > 1100 && b.getBoundingClientRect().width > 0)
  .map((b) => ({ button: b, row: b.parentElement }))
  .filter(({ row }) => /\/models\//.test(row.textContent));
const changed = [];
for (const { button, row } of rows) {
  const path = row.textContent;
  const visible = !!button.querySelector('svg.lucide-eye');
  const keep = wanted.some((w) => path.includes(w));
  if (visible !== keep) { button.click(); changed.push(path.match(/models\/([^/]+)/)?.[1]); }
}
return changed;
"
