// Shows which author marks are left in a copy: `pnpm credit:check <file, folder, or URL>...`
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { holders, site } from '../../lib/author.mjs';
import { pageRef } from '../../lib/credit-seal.mjs';
import { hasCredit } from './image.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const list = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((f) => f.isFile());

// Every quiet mark the site can carry, and where it belongs.
const refs = new Map();
for (const f of list(join(root, 'content/docs'))) {
  const match = /^(.*)\.(en|zh|ja)\.mdx$/.exec(join(f.parentPath, f.name).slice(join(root, 'content/docs/').length).replace(/\\/g, '/'));
  if (!match) continue;
  const slug = match[1].replace(/(^|\/)index$/, '');
  const path = `/${match[2]}/docs${slug && `/${slug}`}`;
  refs.set(pageRef(path), path);
}

/** Reads the data sealed for the guard. */
function openSeal(text) {
  const [, key, data] = /["'`](\d{1,3})\.([A-Za-z0-9+/=]{200,})["'`]/.exec(text) ?? [];
  if (!data) return;
  const bytes = Buffer.from(data, 'base64').map((b, i) => b ^ ((Number(key) + i * 7) & 255));
  try {
    return JSON.parse(Buffer.from(bytes).toString('utf8'));
  } catch {}
}

function marks(name, data) {
  const found = [];
  if (hasCredit(data)) found.push('image credit');
  const text = data.toString('utf8');
  for (const { name } of holders) if (text.includes(name)) found.push(`name ${name}`);
  if (text.includes(site.url)) found.push('original address');
  const seal = openSeal(text);
  if (seal) found.push(`guard sealed for ${seal.holders.map((h) => h.name).join(', ')}, ${seal.site}`);
  for (const ref of new Set(text.match(/\b[0-9a-f]{16}\b/g))) {
    if (refs.has(ref)) found.push(`mark ${ref} = ${site.url}${refs.get(ref)}`);
    else if (ref === pageRef(basename(name))) found.push(`mark ${ref} = ${basename(name)}`);
  }
  return found;
}

const targets = process.argv.slice(2);
if (targets.length === 0) throw new Error('Usage: pnpm credit:check <file, folder, or URL>...');
for (const target of targets) {
  const files = /^https?:/.test(target)
    ? [[target, Buffer.from(await (await fetch(target)).arrayBuffer())]]
    : (statSync(target).isDirectory() ? list(target).map((f) => join(f.parentPath, f.name)) : [target]).map((f) => [f, readFileSync(f)]);
  for (const [name, data] of files) {
    const found = marks(name, data);
    if (found.length > 0) console.log(`${name}\n  ${found.join('\n  ')}`);
  }
}
