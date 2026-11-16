#!/usr/bin/env bash
# seed.sh <en|zh> [blank]: write the editor's settings.json before launch. Folder pickers do not work on Xvfb.
set -euo pipefail
locale="en-US"; [ "${1:-en}" = "zh" ] && locale="zh-CN"
demo="${DEMO_ROOT:-/EXVS2OB}"
store="${XDG_DATA_HOME:-$HOME/.local/share}/com.kjjkjjzyayufqza.exvsmod"
mkdir -p "$store" "$demo/dplcache_release" "$demo/workspace" "$demo/mod"
if [ "${2:-}" = "blank" ]; then
  printf '{\n  "appLocale": "%s",\n  "resourceRegistryCustomUnitMigrated": true\n}\n' "$locale" > "$store/settings.json"
else
  cat > "$store/settings.json" <<JSON
{
  "appLocale": "$locale",
  "resourceRegistryCustomUnitMigrated": true,
  "obDplCachePath": "$demo/dplcache_release",
  "obModPath": "$demo/mod",
  "testEditorFolder": "$demo/workspace",
  "sidebarOpen": true
}
JSON
fi
echo "$store/settings.json"
