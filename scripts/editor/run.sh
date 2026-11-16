#!/usr/bin/env bash
# Starts the editor on display :99 (1440x900 at 2x), closes the debug inspector, waits for the bridge.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
dir="${EDITOR_DIR:-$here/../../../exvs-mod-project}"
export DISPLAY=:99
if ! xdpyinfo >/dev/null 2>&1; then
  Xvfb :99 -screen 0 2880x1800x24 -nolisten tcp >/dev/null 2>&1 &
  sleep 1
fi
pkill -f 'target/debug/app' 2>/dev/null && sleep 2 || true
(
  cd "$dir/src-tauri"
  GDK_SCALE=2 LIBGL_ALWAYS_SOFTWARE=1 WEBKIT_DISABLE_DMABUF_RENDERER=1 NO_AT_BRIDGE=1 \
    nohup dbus-run-session -- ./target/debug/app >/tmp/exvs-editor.log 2>&1 &
)
win=""
for _ in $(seq 1 60); do win="$(xdotool search --name '^EXVS Mod Project$' 2>/dev/null | head -1 || true)"; [ -n "$win" ] && break; sleep 1; done
[ -z "$win" ] && { echo "editor window did not appear, see /tmp/exvs-editor.log"; exit 1; }
for _ in $(seq 1 30); do node "$here/bridge.mjs" 'return 1' >/dev/null 2>&1 && break; sleep 1; done
xdotool windowsize "$win" 2880 1800; xdotool windowmove "$win" 0 0; sleep 2
# The debug build docks an inspector at the bottom. Its close button sits at the left of its toolbar.
[ "$(node "$here/bridge.mjs" 'return innerHeight')" != "900" ] && { xdotool mousemove 30 1228 click 1; sleep 1.5; }
node "$here/bridge.mjs" 'return [innerWidth, innerHeight]'
