// Build-time data for the credit guard. Import it only from the server or a script.
import { createHash } from 'node:crypto';
import { author, site } from './author.mjs';

// Hosts where the site is at home. A Vercel preview matches by the last two parts of its name.
const homeHosts = [
  new URL(site.url).hostname,
  `${new URL(site.url).hostname.replace(/-/g, '--').replace(/\./g, '-')}.translate.goog`,
  'exvs-modding.vercel.app',
  'moovoos-projects.vercel.app',
  'localhost',
  '127.0.0.1',
  '[::1]',
];

const text = {
  en: ['This is a copy, not the original site.', 'Author: ', 'Original page: ', 'Keep this credit in every copy.'],
  zh: ['這是副本，不是原站。', '作者：', '原站頁面：', '任何副本都必須保留本署名。'],
  ja: ['これは複製で、元のサイトではありません。', '作者：', '元のページ：', '複製には必ずこの作者表示を残してください。'],
};

/** Must match `hash` in `credit-guard.ts`. */
function hash(value) {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) h = Math.imul(h ^ value.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Guard data as `<key>.<base64>`, so a search and replace over a copied site does not reach it. */
export function sealCredit(key) {
  const data = {
    name: author.name,
    url: author.url,
    site: site.url,
    line: `© ${site.years} ${author.name} · ${site.name}`,
    hosts: homeHosts.map(hash),
    text,
  };
  const bytes = Buffer.from(JSON.stringify(data), 'utf8').map((b, i) => b ^ ((key + i * 7) & 255));
  return `${key}.${Buffer.from(bytes).toString('base64')}`;
}

/** Quiet mark for one page or image. `pnpm credit:check` recomputes it to prove where a copy came from. */
export function pageRef(path) {
  return createHash('sha256').update(`${author.name}\n${site.url}\n${path}`).digest('hex').slice(0, 16);
}
