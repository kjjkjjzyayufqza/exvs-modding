# EXVS Modding

How to use EXVS Mod Project, the EXVS2 editor. Pages are in English, Traditional Chinese, and Japanese.
Covers MBON, GVS, EXVS2, EXVS2XB, EXVS2OB.

## Preview

```bash
pnpm install
pnpm dev
```

Open http://127.0.0.1:2010. 2010 is the arcade release year of the first Extreme Vs.

`pnpm build` writes a static site to `out/`. `pnpm serve` serves it on the same port.

The editor zip is a separate download. It does not belong in this folder.

## Author and copyright

© 2026 [kjjkjjzyayufqza](https://github.com/kjjkjjzyayufqza). All rights reserved. The original site is https://modding.exvsmod.com.
See [LICENSE.md](LICENSE.md).

The author name lives in `lib/author.mjs`. `pnpm build` lists every hand-written file that still has another name.
`pnpm credit:check <file, folder, or URL>` shows which author marks a copy still carries.

Built with [Fumadocs](https://fumadocs.dev).
