// Turns a "Submit a page" issue into page files. The `issue-to-page` workflow runs it after a maintainer accepts the issue.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { categories, games, levels, loginPattern } from '../../lib/community.mjs';

// Must match the labels in `.github/ISSUE_TEMPLATE/1-submit-page.yml`, in the same order.
export const formLabels = {
  title: 'Page title / 標題 / タイトル',
  slug: 'File name / 檔名 / ファイル名',
  language: 'Language / 語言 / 言語',
  category: 'Category / 分類 / カテゴリ',
  games: 'Games / 遊戲版本 / 対象ゲーム',
  level: 'Level / 難度 / 難易度',
  description: 'One-line summary / 一句話簡介 / 一行の説明',
  sources: 'Sources and credits / 來源與致謝 / 出典とクレジット',
  body: 'Page text / 內文 / 本文',
  rules: 'Rules / 規則 / ルール',
};

export const languages = { English: 'en', 中文: 'zh', 日本語: 'ja' };

const imageUrl = /^https:\/\/github\.com\/user-attachments\/assets\/[\da-f-]{36}$/;
const maxImages = 30;
const maxImageBytes = 1024 * 1024;

/** The answers of the form. The page text may hold any heading, so it ends at the last "Rules" label. */
export function readForm(issueBody) {
  const text = `\n${issueBody.replace(/\r\n/g, '\n')}\n`;
  const keys = Object.keys(formLabels);
  const heading = (key) => `\n### ${formLabels[key]}\n`;
  const starts = [];
  let from = 0;
  for (const key of keys) {
    const at = key === 'rules' ? text.lastIndexOf(heading(key)) : text.indexOf(heading(key), from);
    if (at < from) throw new Error(`The form has no "${formLabels[key]}" answer. Submit it with the "Submit a page" form.`);
    starts.push(at);
    from = at + heading(key).length - 1;
  }
  const answers = {};
  keys.forEach((key, i) => {
    const value = text.slice(starts[i] + heading(key).length, starts[i + 1]).trim();
    answers[key] = value === '_No response_' ? '' : value;
  });
  return answers;
}

/** Runs `change` on the text outside code fences and inline code. */
function outsideCode(markdown, change) {
  let fence = '';
  return markdown
    .split('\n')
    .map((line) => {
      const mark = /^\s*(`{3,}|~{3,})/.exec(line)?.[1];
      if (fence) {
        if (mark?.startsWith(fence)) fence = '';
        return line;
      }
      if (mark) {
        fence = mark;
        return line;
      }
      return line
        .split(/(`+[^`]+`+)/)
        .map((part, i) => (i % 2 === 1 ? part : change(part, i === 0)))
        .join('');
    })
    .join('\n');
}

/** Moves attached images to local paths. Returns the text and the images to download. */
export function localizeImages(markdown, slug) {
  const images = [];
  const add = (alt, url) => {
    if (!imageUrl.test(url)) throw new Error(`Drag the picture into the form instead of linking it: ${url}`);
    const name = `${slug}-${images.length + 1}`;
    images.push({ url, name });
    return `![${alt.replace(/[[\]]/g, '')}](/shots/community/${name})`;
  };
  const text = outsideCode(markdown, (part) =>
    part.replace(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)|<img\b([^>]*)>/g, (_, alt, url, attributes) => {
      if (url) return add(alt, url);
      const attribute = (name) => new RegExp(`\\b${name}="([^"]*)"`).exec(attributes)?.[1] ?? '';
      return add(attribute('alt'), attribute('src'));
    }),
  );
  if (images.length > maxImages) throw new Error(`A page holds at most ${maxImages} pictures. Split it.`);
  return { text, images };
}

/** Makes plain Markdown safe in MDX: tags, braces, and import or export lines become text. */
export function escapeMdx(markdown) {
  return outsideCode(markdown, (part, lineStart) => {
    const text = part.replace(/(?<!\\)[{}<]/g, '\\$&');
    return lineStart ? text.replace(/^(i|e)(?=(?:mport|xport)\b)/, (c) => `&#${c.charCodeAt(0)};`) : text;
  });
}

function oneOf(name, value, allowed) {
  if (!allowed.includes(value)) throw new Error(`Unknown ${name}: ${value || '(empty)'}. Use ${allowed.join(', ')}.`);
  return value;
}

/** The page file and its images. Image paths still need their file type. */
export function buildPage(issueBody, login) {
  const form = readForm(issueBody);
  if (!loginPattern.test(login)) throw new Error(`Not a GitHub name: ${login}`);
  if (!form.title) throw new Error('The page has no title.');
  if (!/^[a-z\d]+(-[a-z\d]+)*$/.test(form.slug)) throw new Error('The file name uses lowercase English words with hyphens, e.g. replace-body-texture.');
  const locale = languages[oneOf('language', form.language, Object.keys(languages))];
  // Dropdown answers look like `models: Unit models`.
  const category = oneOf('category', form.category.split(':')[0], categories);
  const level = oneOf('level', form.level.split(' ')[0], levels);
  const pageGames = form.games.split(',').map((game) => oneOf('game', game.trim(), games));
  const { text, images } = localizeImages(form.body, form.slug);

  const frontmatter = [
    `title: ${JSON.stringify(form.title)}`,
    ...(form.description ? [`description: ${JSON.stringify(form.description)}`] : []),
    `category: ${category}`,
    `games: [${pageGames.join(', ')}]`,
    `level: ${level}`,
    `authors: [${login}]`,
  ];
  const credits = form.sources ? `\n\n## ${{ en: 'Credits', zh: '致謝', ja: 'クレジット' }[locale]}\n\n${escapeMdx(form.sources)}` : '';
  return {
    path: `content/docs/tutorials/${form.slug}.${locale}.mdx`,
    source: `---\n${frontmatter.join('\n')}\n---\n\n${escapeMdx(text)}${credits}\n`,
    images,
  };
}

/** The file type from the first bytes. A name or a header can lie. */
export function imageType(bytes) {
  const hex = Buffer.from(bytes.subarray(0, 12)).toString('hex');
  if (hex.startsWith('89504e470d0a1a0a')) return 'png';
  if (hex.startsWith('ffd8ff')) return 'jpg';
  if (hex.startsWith('52494646') && hex.endsWith('57454250')) return 'webp';
  throw new Error('A picture is not PNG, JPEG, or WebP.');
}

async function download({ url, name }) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`Cannot download ${url}: ${response.status}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.length > maxImageBytes) throw new Error(`${url} is over ${maxImageBytes / 1024} KB. Save it as WebP or crop it.`);
  return { name, file: `${name}.${imageType(bytes)}`, bytes };
}

if (import.meta.main) {
  const { ISSUE_BODY = '', ISSUE_AUTHOR = '' } = process.env;
  const root = fileURLToPath(new URL('../../', import.meta.url));
  try {
    const page = buildPage(ISSUE_BODY, ISSUE_AUTHOR);
    const images = await Promise.all(page.images.map(download));
    const source = images.reduce(
      (text, { name, file }) => text.replace(`(/shots/community/${name})`, `(/shots/community/${file})`),
      page.source,
    );
    const write = (path, data) => {
      mkdirSync(dirname(join(root, path)), { recursive: true });
      // `wx` refuses to replace a page that exists.
      writeFileSync(join(root, path), data, { flag: 'wx' });
    };
    write(page.path, source);
    for (const { file, bytes } of images) write(`public/shots/community/${file}`, bytes);
    console.log(page.path);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}
