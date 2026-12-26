// Checks every page and public file against the community rules. Needs no install: `node scripts/community/check.mjs`.
// `--partial` turns a missing language into a warning, for a pull request that a maintainer still has to translate.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { categories, findLiveVersion, games, levels, loginPattern } from '../../lib/community.mjs';

const locales = ['en', 'zh', 'ja'];
const maxImageBytes = 1024 * 1024;
const maxFixtureBytes = 128 * 1024;
const imageTypes = ['.webp', '.png', '.jpg', '.jpeg'];
// The only pages that name a version in operation.
const livePolicyPages = ['contributing/rules'];
const listFields = { games, authors: undefined };
const fields = ['title', 'description', 'icon', 'full', 'category', 'games', 'level', 'authors'];

/** Frontmatter as strings and string lists, or an error message. */
export function readFrontmatter(source) {
  const block = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source)?.[1];
  if (block === undefined) return { error: 'Start the file with a frontmatter block between two `---` lines.' };
  const data = {};
  for (const line of block.split(/\r?\n/)) {
    if (line.trim() === '') continue;
    const [, key, raw] = /^([a-z]+):\s*(.*?)\s*$/.exec(line) ?? [];
    if (!key) return { error: `Cannot read the frontmatter line \`${line}\`. Write one \`key: value\` per line.` };
    const unquote = (value) => value.trim().replace(/^(["'])(.*)\1$/, '$2');
    data[key] = /^\[.*\]$/.test(raw) ? raw.slice(1, -1).split(',').map(unquote).filter(Boolean) : unquote(raw);
  }
  return { data };
}

/** Problems in one page. `path` has no locale and no extension, e.g. `tutorials/recolor`. */
export function checkPage(path, source, listedSlugs) {
  const problems = [];
  const { data, error } = readFrontmatter(source);
  if (error) return [error];

  for (const key of Object.keys(data)) if (!fields.includes(key)) problems.push(`Unknown frontmatter field \`${key}\`.`);
  if (!data.title) problems.push('Add a `title:`.');
  for (const [key, allowed] of Object.entries(listFields)) {
    if (data[key] === undefined) continue;
    if (!Array.isArray(data[key]) || data[key].length === 0) problems.push(`Write \`${key}:\` as a list, e.g. \`[${allowed?.[0] ?? 'your-github-name'}]\`.`);
    else if (allowed) for (const value of data[key]) if (!allowed.includes(value)) problems.push(`Unknown \`${key}\` value \`${value}\`. Use ${allowed.join(', ')}.`);
  }
  if (Array.isArray(data.authors)) {
    for (const login of data.authors) if (!loginPattern.test(login)) problems.push(`\`${login}\` is not a GitHub name.`);
  }
  if (data.level !== undefined && !levels.includes(data.level)) problems.push(`Unknown \`level\`. Use ${levels.join(', ')}.`);
  if (data.category !== undefined && !categories.includes(data.category)) problems.push(`Unknown \`category\`. Use ${categories.join(', ')}.`);

  const [folder, slug, ...deeper] = path.split('/');
  if (folder === 'tutorials' && slug && deeper.length === 0 && slug !== 'index' && !listedSlugs.has(slug)) {
    if (!data.category) problems.push(`Add a \`category:\`. Use ${categories.join(', ')}.`);
    if (!data.games) problems.push(`Add \`games:\`. Use ${games.join(', ')}.`);
    if (!data.authors) problems.push('Add `authors:` with your GitHub name.');
  }

  const prose = source.replace(/^(\s*)(```|~~~)[\s\S]*?^\1\2/gm, '');
  if (/^# /m.test(prose)) problems.push('Remove the `# ` heading. The title comes from the frontmatter.');
  for (const [, url] of prose.matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)) {
    if (!url.startsWith('/shots/') && !url.startsWith('/fixtures/')) problems.push(`Put the image \`${url}\` in \`public/shots/\`.`);
  }
  // `<include>` reads any file on the build machine, before the content guard runs.
  if (/<include\b/i.test(source)) problems.push('`<include>` is not allowed in a page.');
  if (!livePolicyPages.includes(path)) {
    const live = findLiveVersion(source);
    if (live) problems.push(`Line ${live.line} names ${live.name}, which is in operation. See the community rules. If you mean an index buffer, write "index buffer".`);
  }
  return problems;
}

/** The problem with one file under `public/`, or undefined. */
export function checkPublicFile(path, bytes) {
  const type = extname(path).toLowerCase();
  if (path.startsWith('fixtures/')) {
    return bytes > maxFixtureBytes ? `Practice files stay under ${maxFixtureBytes / 1024} KB.` : undefined;
  }
  if (!imageTypes.includes(type)) return `Only ${imageTypes.join(', ')} images go in \`public/\`. Game files and archives do not belong in this repo.`;
  if (bytes > maxImageBytes) return `Images stay under ${maxImageBytes / 1024} KB. Save it as WebP.`;
}

function filesIn(dir) {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(dir, join(entry.parentPath, entry.name)).split(sep).join('/'));
}

/** Every problem in a checkout, as `{ file, message, warning }`. */
export function checkRepo(root, { partial = false } = {}) {
  const found = [];
  const docs = join(root, 'content/docs');
  const navigation = readFileSync(join(root, 'lib/tutorial-navigation.ts'), 'utf8');
  const listedSlugs = new Set(Array.from(navigation.matchAll(/^ {6}'([a-z\d-]+)',$/gm), (match) => match[1]));
  const pages = new Map();

  for (const file of filesIn(docs)) {
    const report = (message) => found.push({ file: `content/docs/${file}`, message, warning: false });
    if (/(^|\/)meta(\.(zh|ja))?\.json$/.test(file)) continue;
    const [, path, locale] = /^((?:[a-z\d]+(?:-[a-z\d]+)*\/)*[a-z\d]+(?:-[a-z\d]+)*)\.(en|zh|ja)\.mdx$/.exec(file) ?? [];
    if (!path) {
      report('Name pages `<name>.en.mdx`, `<name>.zh.mdx`, or `<name>.ja.mdx`, with lowercase English words and hyphens.');
      continue;
    }
    pages.set(path, [...(pages.get(path) ?? []), locale]);
    for (const message of checkPage(path, readFileSync(join(docs, file), 'utf8'), listedSlugs)) report(message);
  }
  for (const [path, present] of pages) {
    const missing = locales.filter((locale) => !present.includes(locale));
    if (missing.length > 0) {
      found.push({ file: `content/docs/${path}.${present[0]}.mdx`, message: `Missing languages: ${missing.join(', ')}.`, warning: partial });
    }
  }

  const site = join(root, 'public');
  for (const file of filesIn(site)) {
    const message = checkPublicFile(file, statSync(join(site, file)).size);
    if (message) found.push({ file: `public/${file}`, message, warning: false });
  }
  return { found, pages: pages.size };
}

if (import.meta.main) {
  const root = fileURLToPath(new URL('../../', import.meta.url));
  const { found, pages } = checkRepo(root, { partial: process.argv.includes('--partial') });
  for (const { file, message, warning } of found) {
    const level = warning ? 'warning' : 'error';
    console.log(process.env.GITHUB_ACTIONS ? `::${level} file=${file}::${message}` : `${level}: ${file}\n  ${message}`);
  }
  const errors = found.filter(({ warning }) => !warning).length;
  console.log(`Checked ${pages} pages: ${errors} error(s), ${found.length - errors} warning(s).`);
  if (errors > 0) process.exit(1);
}
