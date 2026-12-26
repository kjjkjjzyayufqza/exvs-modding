// Runs after `next build`: writes the author credit into every file in `out/`, then fails the build if one is missing.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { authorNames, authors, creditLine, site } from '../../lib/author.mjs';
import { pageRef } from '../../lib/credit-seal.mjs';
import { creditImage } from './image.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const out = join(root, 'out');
const problems = [];

const keep = 'Do not remove or change this credit. / 不得刪除或修改本署名。/ この作者表示を削除、変更してはなりません。';
const bundleBanner = `/*! ${creditLine()} | Bundled libraries keep their own licenses. */\n`;
// Shown by CSS alone when a page has no credit element left. Escaped, so a search and replace misses it.
const escaped = Array.from(creditLine(), (c) => `\\${c.codePointAt(0).toString(16)} `).join('');
const cssFallback = `\nbody:not(:has([data-credit]))::after{content:"${escaped}";display:block;padding:12px 16px;text-align:center;font-size:14px}\n`;

function stampHtml(html, path) {
  const comment = `<!-- ${creditLine(path)} | ${authors.map(({ url }) => url).join(' ')} | ${keep} -->`;
  if (html.includes(comment)) return html;
  return `${html.replace(/^<!DOCTYPE html>/i, (doctype) => `${doctype}${comment}`)}${comment}`;
}

function checkHtml(html, path) {
  const needed = {
    comment: `<!-- ${creditLine(path)}`,
    ...Object.fromEntries(authors.map(({ name }) => [`author meta for ${name}`, `<meta name="author" content="${name}"/>`])),
    'copyright meta': `<meta name="copyright" content="${creditLine(path)}"/>`,
    'structured data': '"copyrightHolder"',
    footer: '<footer data-credit=""',
    guard: `[data-credit]`,
    ...(path && { canonical: `<link rel="canonical" href="${site.url}${path === '/' ? '' : path}"/>` }),
    ...(/^\/\w+\/docs/.test(path) && { ref: `data-ref="${pageRef(path)}"` }),
  };
  for (const [what, text] of Object.entries(needed)) {
    if (!html.includes(text)) problems.push(`${path || '404'}: no ${what}`);
  }
}

const count = { html: 0, bundles: 0, images: 0 };
for (const entry of readdirSync(out, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const file = join(entry.parentPath, entry.name);
  const url = `/${relative(out, file).split(sep).join('/')}`;
  const type = extname(file);
  // Tutorial samples stay as they are. Pages quote their sizes and hashes.
  if (url.startsWith('/fixtures/')) continue;

  if (type === '.html') {
    const page = url.replace(/\.html$/, '');
    const path = /^\/(_not-found|404)$/.test(page) ? '' : page === '/index' ? '/' : page;
    const html = stampHtml(readFileSync(file, 'utf8'), path);
    writeFileSync(file, html);
    checkHtml(html, path);
    count.html++;
  } else if (type === '.js' || type === '.css') {
    const code = readFileSync(file, 'utf8');
    if (!code.startsWith(bundleBanner)) writeFileSync(file, `${bundleBanner}${code}${type === '.css' ? cssFallback : ''}`);
    count.bundles++;
  } else if (type === '.webp' || type === '.png') {
    const image = readFileSync(file);
    writeFileSync(
      file,
      creditImage(image, { name: authorNames, url: authors.map(({ url }) => url).join(' '), line: creditLine(), source: site.url, ref: pageRef(entry.name) }),
    );
    count.images++;
  }
}

// Files that carry the names by hand.
for (const file of ['LICENSE.md', 'README.md', 'package.json', ...['en', 'zh', 'ja'].map((l) => `content/docs/copyright.${l}.mdx`)]) {
  const text = readFileSync(join(root, file), 'utf8');
  for (const { name } of authors) if (!text.includes(name)) problems.push(`${file}: no ${name}`);
}
for (const file of ['llms.txt', 'llms-full.txt', 'robots.txt', 'api/search']) {
  if (!readFileSync(join(out, file), 'utf8').includes(creditLine())) problems.push(`${file}: no credit line`);
}

if (problems.length > 0) {
  console.error(`Author credit missing in ${problems.length} place(s):\n${problems.slice(0, 40).join('\n')}`);
  process.exit(1);
}
console.log(`Author credit: ${count.html} pages, ${count.bundles} bundles, ${count.images} images.`);
