# Editor screenshots

Builds EXVS Mod Project on Linux and retakes the shots in `public/shots/`. Run from this folder.

## Once per machine

```bash
sudo apt-get install -y libwebkit2gtk-4.1-dev libgtk-3-dev libayatana-appindicator3-dev librsvg2-dev libsoup-3.0-dev build-essential pkg-config libssl-dev fonts-noto-cjk xvfb xdotool imagemagick x11-utils dbus
```

```bash
./build.sh
```

`build.sh` clones the editor next to this repo at `EDITOR_TAG` (default `v0.1.17`) and builds the debug binary. Set `EDITOR_DIR` to reuse another checkout.

## Game files

Put the `.fhm2d` files a shot needs in `/EXVS2OB/dplcache_release` (set `DEMO_ROOT` to move it). Download only those. Never commit game files.

| File | Used by |
| --- | --- |
| `0x036B9E67.fhm2d` | workspace, repack (Character ID Table) |
| `0x49235031.fhm2d` | single-unpack, single-repack |
| `0x0DCED34E.fhm2d` | unit-extract, unit-model-render |
| `0x179EC42D.fhm2d` | scene-import, scene-render |

fhm2d-init counts every table pack it knows in that folder.

## Each shot

1. `./seed.sh en` (or `zh`) writes demo paths. `./seed.sh en blank` gives a first launch.
2. `./run.sh` starts the editor on display `:99`.
3. `node bridge.mjs "location.hash = '#/Config'"` opens a page. `./click.sh "File"` clicks a visible label or placeholder.
4. `./pick.sh /EXVS2OB/dplcache_release/0x179EC42D.fhm2d` answers the next file or folder picker. Run it, then click the field.
5. `./type.sh "<placeholder>" "<text>"` fills an input.
6. `./shot.sh en config` writes `public/shots/en/config.webp`. A third argument crops, e.g. `2880x1040+0+0`.

The screen is 1440x900 at 2x, so crop values are twice the CSS pixels. `pkill -f target/debug/app` stops the editor.

| Shot | Page | Setup | Crop |
| --- | --- | --- | --- |
| first-launch | `#/` | `seed.sh <l> blank` | |
| settings | `#/` | click Options, Settings | |
| config | `#/Config` | | |
| fhm2d-init | `#/` | click FHM2D Init, extract Character ID Table | |
| workspace | `#/` | ID table tab, select ID: 1001001 | |
| repack | `#/` | edit a value, Save File, Repack changes | |
| workspace-layout | `#/` | click the layout button at 1692,132 | |
| single-unpack | `#/SingleFhm2d` | pick the file and output folder | |
| single-repack | `#/SingleFhm2d` | Repack tab, pick the unpacked folder | `2880x1520+0+0` |
| scene | `#/SceneEdit` | click File | |
| scene-import | `#/SceneEdit` | File, Import .fhm2d | |
| scene-render | `#/SceneEdit` | Load into Scene, wait for textures, zoom out | |
| unit-model | `#/UnitModelEdit` | click File | |
| unit-extract | `#/UnitModelEdit` | File, Extract .fhm2d to folders | |
| unit-model-render | `#/UnitModelEdit` | Extract, then Reset view | |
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
