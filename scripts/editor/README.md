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

## Each shot

1. `./seed.sh en` (or `zh`) writes demo paths. `./seed.sh en blank` gives a first launch.
2. `./run.sh` starts the editor on display `:99`.
3. `node bridge.mjs "location.hash = '#/Config'"` opens a page. `./click.sh "File"` clicks a visible label.
4. `./shot.sh en config` writes `public/shots/en/config.webp`. A third argument crops, e.g. `2880x1040+0+0`.

The screen is 1440x900 at 2x, so crop values are twice the CSS pixels. `pkill -f target/debug/app` stops the editor.

| Shot | Page | Setup | Crop |
| --- | --- | --- | --- |
| first-launch | `#/` | `seed.sh <l> blank` | |
| settings | `#/` | click Options, Settings | |
| config | `#/Config` | | |
| fhm2d-init | `#/` | click FHM2D Init | |
| workspace | `#/` | | `2300x600+540+80` |
| workspace-layout | `#/` | click the layout button at 1692,132 | |
| single-unpack | `#/SingleFhm2d` | Unpack tab | |
| single-repack | `#/SingleFhm2d` | Repack tab | `2880x1000+0+0` |
| scene | `#/SceneEdit` | click File | |
| unit-model | `#/UnitModelEdit` | click File | |
| registry | `#/ResourceRegistry` | | `2880x1040+0+0` |
| misc | `#/MiscTools` | | |
| mission | `#/MissionNodeEditor` | | `1240x580+1080+640` |
| mbon | `#/MbonWorkspace` | | `2880x680+0+0` |
| mbon-init | `#/MbonWorkspace` | click Data init | |

## Limits

- No game files are used, so pages show empty states. Shots taken with real files on Windows can replace these under the same names.
- GTK folder pickers do not respond on Xvfb. Set paths with `seed.sh`.
- The debug build serves the MCP bridge on `127.0.0.1:11000`. Release builds do not.
