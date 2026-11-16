#!/usr/bin/env bash
# Clones EXVS Mod Project at a release tag and builds the Linux debug binary.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
tag="${EDITOR_TAG:-v0.1.17}"
dir="${EDITOR_DIR:-$here/../../../exvs-mod-project}"
if [ ! -d "$dir/.git" ]; then
  GIT_LFS_SKIP_SMUDGE=1 git clone --depth 1 --branch "$tag" https://github.com/kjjkjjzyayufqza/exvs-mod-project "$dir"
else
  GIT_LFS_SKIP_SMUDGE=1 git -C "$dir" fetch -q --depth 1 origin tag "$tag"
  GIT_LFS_SKIP_SMUDGE=1 git -C "$dir" checkout -q "$tag"
fi
cd "$dir"
pnpm install --frozen-lockfile
pnpm tauri build --debug --no-bundle
echo "$dir/src-tauri/target/debug/app"
