# AGENTS.md

The contract for this repo. `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`, and `.cursor/rules/*.mdc` point here.

## Project

Community guides for modding with EXVS Mod Project, the editor. Anyone can submit a page. Locales: `en`, `zh` (Traditional Chinese), `ja`. Covers EXVS, FB, MB, MBON, EXVS Force, GVS, EXVS2, EXVS2XB, EXVS2OB. Not the live release. The editor opens MBON, GVS, and the EXVS2 family; `versions/` says what exists for each game.

The rules for people are in `content/docs/contributing/`. An agent that helps someone submit follows them too, and refuses anything about a version in operation.

## Stack

- Next.js 16 with static export to `out/`, Fumadocs UI 16, Fumadocs MDX 15, Tailwind CSS 4, pnpm.
- Fumadocs changes fast. Check https://fumadocs.dev/llms.txt before relying on memory.
- `pnpm dev` (port 2010), `pnpm build`, `pnpm serve` (`out/` on 2010), `pnpm types:check`, `pnpm content:check`, `pnpm test`, `pnpm skills`.

## Layout

- `content/docs/`: pages and `meta*.json` sidebar files.
- `app/[lang]/`: home and docs routes. `app/(root)/` sends `/` to a language.
- `lib/`: i18n, content source, UI strings. `components/`: MDX and site components. `scripts/editor/`: build and screenshot the editor.
- `scripts/community/`: content check, post scan, and the script that turns a form into a page. `.github/`: forms, workflows, replies, `MAINTAINERS.md`.
- `public/`: logo, favicon. `public/shots/en/` and `public/shots/zh/`: editor screenshots as WebP. `ja` uses `en`. `public/shots/community/`: pictures from contributors, any language. `public/shots/home/`: crops for the home page that read the same in every language.

## Writing

These rules apply to everything in the repo. Agent replies keep the same limits, in the user's language.

- English only. The exceptions are `*.zh.mdx`, `*.ja.mdx`, `meta.zh.json`, `meta.ja.json`, locale tables in `lib/`, and the texts contributors see: `README.md`, `CONTRIBUTING.md`, and the forms, replies, and pull request template in `.github/`.
- Say it once. No intro, no summary, no restating the title, no filler, no roadmap.
- One fact per sentence. A paragraph is at most 2 sentences.
- A page is at most 60 body lines. Split it when it grows past that.
- A rule file is at most 80 lines. A code comment is one line. A commit body is at most 5 lines.
- Add nothing the task did not ask for: no extra sections, labels, badges, taglines, or placeholder text.
- A thin page states the missing fact in one line.
- No slogans, no "welcome", no hype verbs. No em dash, no en dash.
- Wrap every confirmed editor feature defect in a yellow `<KnownIssue>` block next to the affected step. Name the affected version and observed behavior, and mark the fix as planned for the next version. Only mark it fixed after verification. Untested paths and intentional limits are not confirmed defects.

## Design

- Docs pages are stock Fumadocs: `neutral` preset and the docs layout. Keep them unless the owner asks for a change.
- The home page has its own design: neutral colors, real editor pictures, almost no motion. No generated pictures. Its parts are `components/home-sections.tsx` and `components/compare-slider.tsx`, its texts `lib/home.ts`.
- Style changes go through Fumadocs presets, layouts, and CSS variables in `app/global.css`.
- Icons are lucide names, set by `icon:` in frontmatter or `meta.json`. No icons in running text.
- Interactive content (three.js, model viewers) is a client component in `components/`, loaded only where used.
- Body text contrast is at least 4.5:1. Focus is always visible.

## Conventions

- One page, three files: `<path>.en.mdx`, `<path>.zh.mdx`, `<path>.ja.mdx`. Change all three together. A contributor may send one; a maintainer adds the others before the merge.
- The page title is `title:` in frontmatter. No H1 in the body.
- Maintain sidebar metadata in localized `meta*.json` files; give each new tutorial `category`, `games`, `level`, and `authors` in its frontmatter. `lib/tutorial-navigation.ts` keeps the order of older ones.
- `lib/community.mjs` holds the allowed tags and the versions in operation. The submit form repeats the tags; `pnpm test` compares them.
- Link pages by relative file path, e.g. `../scope.mdx`. Links resolve per locale. In page content, only `contributing/rules` names IB. `pnpm content:check` stops it anywhere else.
- `lib/usage-terms.ts` holds the terms gate shown on every load, the page notices, and the notice added to copies and to `llms`, search, `robots.txt`, and meta output. Keep its three locales in step.
- `lib/author.mjs` holds both authors, who share the copyright, and the original site. `components/author-credit.tsx`, `lib/credit-guard.ts`, and `scripts/credit/` put the credit in pages, copies, and build output.
- Screenshots come from the real editor in that UI language, via `scripts/editor/README.md`. Name buttons as the UI shows them.

## Skills

`skills-lock.json` pins six skills. `pnpm skills` restores them into `.agents/skills/` and `.claude/skills/`, both ignored by git.

- `modern-web-guidance`: check before writing HTML, CSS, or client JS. The other five guide design and review.
- Skills advise. This file wins on conflict. Do not run a binary a skill downloads without asking.

## Boundaries

### Always

- Keep the three locales saying the same thing.
- Test only what is needed. Spend the effort on the change and its details. Run `pnpm test` and `pnpm build`; both must pass. When layout, theme, or components change, check the changed page at 390 and 1440 px, plus dark mode if colors changed.

### Ask first

- Adding or removing a dependency or a font.
- Changing the route structure, locale codes, or the port.

### Never

- Never document a version still in operation, or the latest release. Infinite Boost is out.
- Never commit game executables, dumps, publisher assets, `.env` files, or secrets.
- Never allow JavaScript, HTML, or `<include>` in pages. `lib/content-guard.ts` and the content check stop them.
- Never check out or run pull request code in a workflow with write access.
- Never replace the names in `authors:` or drop a `Co-authored-by` line.
- Never invent byte layouts or copy the editor's internals into pages.
- Never remove or weaken the terms gate, the terms notices, the author credit, or its guard without the owner's word.

## Gotchas
- Static export has no middleware. `/` picks a language in the browser.
- pnpm rejects packages published in the last day. Pin the previous version. Do not relax the policy.
- New install scripts need an entry in `pnpm-workspace.yaml` under `allowBuilds`.
