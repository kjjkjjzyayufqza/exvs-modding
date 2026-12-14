# Editor screenshots

Builds EXVS Mod Project on Linux and retakes the shots in `public/shots/`. Run from this folder.

## Once per machine

```bash
sudo apt-get install -y libwebkit2gtk-4.1-dev libgtk-3-dev libayatana-appindicator3-dev librsvg2-dev libsoup-3.0-dev build-essential pkg-config libssl-dev fonts-noto-cjk xvfb xdotool imagemagick x11-utils dbus
```

```bash
./build.sh
```

`build.sh` clones the editor next to this repo at `EDITOR_TAG` (default `v0.1.17`) and builds the debug binary. Set `EDITOR_DIR` to reuse another checkout. `EDITOR_TAG=main` builds the cross-platform and render fix, which `v0.1.19` does not include.

## Game files

Put the `.fhm2d` files a shot needs in `/EXVS2OB/dplcache_release` (set `DEMO_ROOT` to move it). Download only those. Never commit game files.

| File | Used by |
| --- | --- |
| `0x036B9E67.fhm2d` | workspace, repack (Character ID Table) |
| `0x49235031.fhm2d` | single-unpack, single-repack |
| `0x0DCED34E.fhm2d` | unit-extract, unit-model-render |
| `0x179EC42D.fhm2d` | scene-import, scene-render, stage-move, stage-save, stage-repack |
| `0x1444BF61.fhm2d`, `0x45BF8579.fhm2d`, `0x308FB7AF.fhm2d`, `0x0B909FF1.fhm2d` | id-extract-all, param-edit, param-repack, msc, effect |
| `0x1587139A.fhm2d` | effect (Common Effect, through FHM2D Init) |
| `0x49235031.fhm2d`, `0x3CC8B10B.fhm2d`, `0x0CEE3991.fhm2d` | card-icons, stage-icons |
| `0x412A8FE9.fhm2d`, `0xBA711A2E.fhm2d`, `0x816E3270.fhm2d`, `0x9EBA12E0.fhm2d`, `0xCF4128F8.fhm2d`, `0x6FECA76A.fhm2d` | unit-files-* (Character ID 1009001) |

fhm2d-init counts every table pack it knows in that folder.

## Each shot

1. `./seed.sh en` (or `zh`) writes demo paths. `./seed.sh en blank` gives a first launch.
2. `./run.sh` starts the editor on display `:99`.
3. `node bridge.mjs "location.hash = '#/Config'"` opens a page. `./click.sh "File"` clicks a visible label or placeholder.
4. `./pick.sh <path> [<path>...]` answers the next file, folder, or save dialogs in order. Run it, then click the field.
5. `./type.sh "<placeholder>" "<text>"` fills an input. `./field.sh ammoCount 12` sets a labelled Param or ID table field.
6. `./shot.sh en config` writes `public/shots/en/config.webp`. A third argument crops, e.g. `2880x1040+0+0`.

| Helper | Use |
| --- | --- |
| `tab.sh "<label>"` | Switch a tab. Tabs ignore synthetic clicks. |
| `expand.sh "<name>"` | Open a folder in a file tree by its chevron. |
| `check.sh "<text>"` | Toggle the checkbox in the row that contains the text. |
| `row-btn.sh "<text>" "<title or icon>"` | Click a button inside the row that contains the text, such as `Replace`. |
| `only-models.sh <part>...` | In the Unit Model Editor, show only models whose path contains a part. |
| `toasts.sh [clear]` | Print the toasts seen since the first call. |

The screen is 1440x900 at 2x, so crop values are twice the CSS pixels. `pkill -f target/debug/app` stops the editor.

| Shot | Page | Setup | Crop |
| --- | --- | --- | --- |
| first-launch | `#/` | `seed.sh <l> blank` | |
| settings | `#/` | click Options, Settings | |
| config | `#/Config` | | |
| fhm2d-init | `#/` | click FHM2D Init, extract Character ID Table | |
| fhm2d-init-batch | `#/` | FHM2D Init, Batch, Select All (33) | |
| unit-files-list | `#/` | List tab, search 1009001, select the card | |
| unit-files-id-row | `#/` | Jump to Character ID Table, collapse EDITORS | |
| unit-files-extracted | `#/` | Extract All to Workspace, expand `002chara` and `040msc` | |
| unit-files-model | `#/UnitModelEdit` | File, Open model folder, `002chara/Model_412A8FE9` | |
| workspace | `#/` | ID table tab, select ID: 1001001 | |
| repack | `#/` | edit a value, Save File, Repack changes | |
| workspace-layout | `#/` | click the layout button at 1692,132 | |
| single-unpack | `#/SingleFhm2d` | pick the file and output folder | |
| single-repack | `#/SingleFhm2d` | Repack tab, pick the unpacked folder | `2880x1520+0+0` |
| scene | `#/SceneEdit` | click File | |
| scene-import | `#/SceneEdit` | File, Import .fhm2d | |
| scene-render | `#/SceneEdit` | Load into Scene, wait for textures, zoom out | |
| stage-move, stage-save, stage-repack | `#/SceneEdit` | Open the extracted stage folder, set object #14 Trans Y to 40, Save as Folder, Repack | |
| unit-model | `#/UnitModelEdit` | click File | |
| unit-extract | `#/UnitModelEdit` | File, Extract .fhm2d to folders | |
| unit-model-render | `#/UnitModelEdit` | Extract, `only-models.sh _body_normal _wep_shield00 _wep_brifle00`, Reset view | |
| recolor-replace, recolor-render | `#/UnitModelEdit` | Textures, Replace on `pbr1_basecolor` with a hue-shifted PNG | |
| id-extract-all | `#/` | ID table, search 20008001, Extract All to Workspace | |
| param-edit, param-repack | `#/` | Param, pick `armsparam.bin`, set ammoCount and initialAmmoCount to 12, Save, Repack changes | |
| workspace-speed-param-* | `#/` | Param, Speed param, pick `041cpm/Param_9EBA12E0/speedparam.bin`, filter `boostDash`, 245 to 250, Save, Reload | |
| workspace-vernier-param-* | `#/` | Param, Vernier table, pick `002chara/Model_412A8FE9/vernier_table_001gundam_009hmzk2r_001.bin`, filter `Scale`, 1 to 1.25, Save, Reload | |
| tables-param-* | `#/` | Param, Character param, pick `041cpm/Param_9EBA12E0/characterparam.bin`, filter `camera`, 0 to 0.5, Save, Reload | |
| tables-shell-open, tables-jnttbl-open | `#/UnitModelEdit` | Open `002chara/Model_412A8FE9`, Package root, click the `.shl`; models, body_normal, its `.jnttbl`, search `ATAMA` | |
| unit-static-fbx-* | `#/UnitModelEdit` | Same folder, right-click the first Models row, Export model; toolbar Export loaded models as FBX | |
| msc | `#/` | MSC, Pick folder, Decompile All | |
| effect | `#/` | Effect, Browse, Load | |
| card-icons, stage-icons | `#/` | Init pack, Refresh Nutexb | |
| registry | `#/ResourceRegistry` | | `2880x1040+0+0` |
| misc | `#/MiscTools` | | |
| mission | `#/MissionNodeEditor` | | `1240x580+1080+640` |
| mbon | `#/MbonWorkspace` | | `2880x680+0+0` |
| mbon-init | `#/MbonWorkspace` | click Data init | |

## Limits

- GTK file and folder pickers do not respond on Xvfb. Use `pick.sh`, or set paths with `seed.sh`.
- `v0.1.17` builds paths with backslashes, so on Linux it writes names like `models\name`. After `run.sh`, run `./linux-paths.sh`. For folders already written, run `python3 fix-backslash-dirs.py <folder>`. An editor build with the cross-platform path fix needs neither.
- The 3D view of `v0.1.17` stays blank at 2x, and imported stages show no textures. Both are fixed in the same editor build.
- The debug build serves the MCP bridge on `127.0.0.1:11000`. Release builds do not.
