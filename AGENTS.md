# AGENTS.md

The contract for this repo. `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`, and `.cursor/rules/*.mdc` point here.

## Project

How to use EXVS Mod Project, the editor. Version 1 documents the editor only. Locales: `en`, `zh` (Traditional Chinese), `ja`. Covers MBON, GVS, EXVS2, EXVS2XB, EXVS2OB. Not the live release.

## Stack

- Next.js 16 with static export to `out/`, Fumadocs UI 16, Fumadocs MDX 15, Tailwind CSS 4, pnpm.
- Fumadocs changes fast. Check https://fumadocs.dev/llms.txt before relying on memory.
- `pnpm dev` (port 2010), `pnpm build`, `pnpm serve` (`out/` on 2010), `pnpm types:check`, `pnpm skills`.

## Layout

- `content/docs/`: pages and `meta*.json` sidebar files.
- `app/[lang]/`: home and docs routes. `app/(root)/` sends `/` to a language.
- `lib/`: i18n, content source, UI strings. `components/`: MDX and site components. `scripts/editor/`: build and screenshot the editor.
- `public/`: logo, favicon. `public/shots/en/` and `public/shots/zh/`: editor screenshots as WebP. `ja` uses `en`.

## Writing

These rules apply to everything in the repo. Agent replies keep the same limits, in the user's language.

- English only. The exceptions are `*.zh.mdx`, `*.ja.mdx`, `meta.zh.json`, `meta.ja.json`, and locale tables in `lib/`.
- Say it once. No intro, no summary, no restating the title, no filler, no roadmap.
- One fact per sentence. A paragraph is at most 2 sentences.
- A page is at most 60 body lines. Split it when it grows past that.
- A rule file is at most 80 lines. A code comment is one line. A commit body is at most 5 lines.
- Add nothing the task did not ask for: no extra sections, labels, badges, taglines, or placeholder text.
- A thin page states the missing fact in one line.
- No slogans, no "welcome", no hype verbs. No em dash, no en dash.
- Wrap every confirmed editor feature defect in a yellow `<KnownIssue>` block next to the affected step. Name the affected version and observed behavior, and mark the fix as planned for the next version. Only mark it fixed after verification. Untested paths and intentional limits are not confirmed defects.

## Design

- Stock Fumadocs: `neutral` preset and the docs layout. Keep it unless the owner asks for a change.
- Style changes go through Fumadocs presets, layouts, and CSS variables in `app/global.css`.
- Icons are lucide names, set by `icon:` in frontmatter or `meta.json`. No icons in running text.
- Interactive content (three.js, model viewers) is a client component in `components/`, loaded only where used.
- Body text contrast is at least 4.5:1. Focus is always visible.

## Conventions

- One page, three files: `<path>.en.mdx`, `<path>.zh.mdx`, `<path>.ja.mdx`. Change all three together.
- The page title is `title:` in frontmatter. No H1 in the body.
- Maintain sidebar metadata in localized `meta*.json` files; assign each tutorial to one category in `lib/tutorial-navigation.ts`.
- Link pages by relative file path, e.g. `../scope.mdx`. Links resolve per locale. In page content, the IB limit is written once, on `scope`.
- `lib/usage-terms.ts` holds the terms gate shown on every load, the page notices, and the notice added to copies and to `llms`, search, `robots.txt`, and meta output. Keep its three locales in step.
- `lib/author.mjs` holds the author name and the original site. `components/author-credit.tsx`, `lib/credit-guard.ts`, and `scripts/credit/` put the credit in pages, copies, and build output.
- Screenshots come from the real editor in that UI language, via `scripts/editor/README.md`. Name buttons as the UI shows them.

## Skills

`skills-lock.json` pins six skills. `pnpm skills` restores them into `.agents/skills/` and `.claude/skills/`, both ignored by git.

- `modern-web-guidance`: check before writing HTML, CSS, or client JS. The other five guide design and review.
- Skills advise. This file wins on conflict. Do not run a binary a skill downloads without asking.

## Boundaries

### Always

- Keep the three locales saying the same thing.
- Test only what is needed. Spend the effort on the change and its details. Run `pnpm build`; it must pass. When layout, theme, or components change, check the changed page at 390 and 1440 px, plus dark mode if colors changed.

### Ask first

- Adding or removing a dependency or a font.
- Changing the route structure, locale codes, or the port.

### Never

- Never document a version still in operation, or the latest release. Infinite Boost is out.
- Never commit game executables, dumps, publisher assets, `.env` files, or secrets.
- Never invent byte layouts or copy the editor's internals into pages.
- Never remove or weaken the terms gate, the terms notices, the author credit, or its guard without the owner's word.

## Gotchas
- Static export has no middleware. `/` picks a language in the browser.
- pnpm rejects packages published in the last day. Pin the previous version. Do not relax the policy.
- New install scripts need an entry in `pnpm-workspace.yaml` under `allowBuilds`.
