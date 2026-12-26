<p align="center"><a href="https://modding.exvsmod.com"><img src="public/icon-128.png" width="128" height="128" alt="EXVS Modding logo"></a></p>

<h1 align="center">EXVS Modding</h1>

<p align="center">
  <strong>© 2026 <a href="https://github.com/kjjkjjzyayufqza">kjjkjjzyayufqza</a> and <a href="https://github.com/descatal">descatal</a>. All rights reserved.</strong><br>
  作者與版權所有 kjjkjjzyayufqza 與 descatal<br>
  作者・著作権 kjjkjjzyayufqza と descatal<br>
  <a href="LICENSE.md">Copyright and terms</a>
</p>

Community guides for modding the Extreme Vs. series: EXVS, FB, MB, MBON, EXVS Force, GVS, EXVS2, EXVS2XB, and EXVS2OB. Many use [EXVS Mod Project](https://github.com/kjjkjjzyayufqza/exvs-mod-project), the editor.
Read them at https://modding.exvsmod.com in English, Traditional Chinese, and Japanese.

> [!CAUTION]
> **Nothing about Infinite Boost (IB) or any other version in operation.** One person's mistake can leave everyone without mods.
>
> **不得涉及 Infinite Boost（IB）或任何營運中的版本。** 一個人的錯，可以讓所有人都沒有 mod 可玩。
>
> **Infinite Boost（IB）やほかの稼働中の版は扱いません。** 一人の過ちで、全員が mod を失うことがあります。
>
> [Community rules](https://modding.exvsmod.com/en/docs/contributing/rules) · [社群規則](https://modding.exvsmod.com/zh/docs/contributing/rules) · [ルール](https://modding.exvsmod.com/ja/docs/contributing/rules)

## Take part

| English | 中文 / 日本語 |
| --- | --- |
| [Submit a page](https://github.com/kjjkjjzyayufqza/exvs-modding/issues/new?template=1-submit-page.yml) | 投稿新頁面 / 新しいページを投稿 |
| [Report a problem](https://github.com/kjjkjjzyayufqza/exvs-modding/issues/new?template=2-fix-page.yml) | 回報問題 / 問題を報告 |
| [Request a page](https://github.com/kjjkjjzyayufqza/exvs-modding/issues/new?template=3-request-page.yml) | 許願頁面 / ページのリクエスト |
| [Topics to write](https://modding.exvsmod.com/en/docs/contributing/topics) | [徵稿主題](https://modding.exvsmod.com/zh/docs/contributing/topics) / [募集中の内容](https://modding.exvsmod.com/ja/docs/contributing/topics) |
| [Discussions](https://github.com/kjjkjjzyayufqza/exvs-modding/discussions) | 發問與展示 / 質問と作品紹介 |

[CONTRIBUTING.md](CONTRIBUTING.md) links the guide in each language.

## Preview

You need Node.js 24 or newer and pnpm.

```bash
pnpm install
pnpm dev
```

Open http://127.0.0.1:2010. 2010 is the arcade release year of the first Extreme Vs.

| Command | Use |
| --- | --- |
| `pnpm content:check` | Checks names, tags, languages, files, and versions in operation. |
| `pnpm test` | Tests the community scripts. |
| `pnpm build` | Writes a static site to `out/`. |
| `pnpm serve` | Serves `out/` on the same port. |

The editor zip is a separate download. It does not belong in this folder.

## Authors and copyright

© 2026 [kjjkjjzyayufqza](https://github.com/kjjkjjzyayufqza) and [descatal](https://github.com/descatal). All rights reserved. The original site is https://modding.exvsmod.com.
Community pages belong to the writers named on them. Fork this repo only to send changes back. See [LICENSE.md](LICENSE.md).

The names live in `lib/author.mjs`. `pnpm build` fails when a hand-written file misses one.
`pnpm credit:check <file, folder, or URL>` shows which marks a copy still carries.

Built with [Fumadocs](https://fumadocs.dev).
