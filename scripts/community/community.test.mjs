import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { categories, findLiveVersion, games, levels } from '../../lib/community.mjs';
import { checkPage, checkPublicFile, readFrontmatter } from './check.mjs';
import { buildPage, escapeMdx, formLabels, imageType, languages, localizeImages } from './issue-to-page.mjs';
import { scanPost } from './scan-post.mjs';

const form = readFileSync(new URL('../../.github/ISSUE_TEMPLATE/1-submit-page.yml', import.meta.url), 'utf8');
const request = readFileSync(new URL('../../.github/ISSUE_TEMPLATE/3-request-page.yml', import.meta.url), 'utf8');
const image = 'https://github.com/user-attachments/assets/01234567-89ab-cdef-0123-456789abcdef';

function issue(answers = {}) {
  const all = {
    title: 'Recolor a shield',
    slug: 'recolor-a-shield',
    language: 'English',
    category: 'materials: Materials and textures',
    games: 'EXVS2OB, GVS',
    level: 'beginner / 入門 / 初級',
    description: 'Change one texture.',
    sources: '_No response_',
    body: `## Open\n\n1. Click **File**.\n\n![Shield](${image})`,
    rules: '- [x] This page has nothing about Infinite Boost (IB).',
    ...answers,
  };
  return Object.entries(formLabels)
    .map(([key, label]) => `### ${label}\n\n${all[key]}`)
    .join('\n\n');
}

test('finds a live version in every spelling', () => {
  for (const text of ['Infinite Boost', 'infinite-boost', 'EXVS2IB', 'exvs2 ib mod', '用IB改', 'ＩＢ版', 'インフィニットブースト']) {
    assert.ok(findLiveVersion(text), text);
  }
});

test('leaves other words alone', () => {
  for (const text of ['IBL lighting', 'mesh.ib', 'library', 'EXVS2OB', 'Maxi Boost ON', '0x1B', 'possible']) {
    assert.equal(findLiveVersion(text), undefined, text);
  }
});

test('reports the line of a live version', () => {
  assert.equal(findLiveVersion('one\ntwo IB\nthree').line, 2);
});

test('the rule checkboxes of the forms do not flag a post', () => {
  const template = readFileSync(new URL('../../.github/PULL_REQUEST_TEMPLATE.md', import.meta.url), 'utf8');
  const boxes = Array.from(form.matchAll(/^ {8}- label: (.+)$/gm), (match) => `- [x] ${match[1]}`);
  assert.ok(boxes.some((box) => findLiveVersion(box)));
  assert.equal(scanPost('Recolor a shield', issue({ rules: boxes.join('\n') })), undefined);
  assert.equal(scanPost('Fix a typo', template), undefined);
  assert.ok(scanPost('Port this to IB', ''));
  assert.ok(scanPost('Port this', `${boxes[0]}\nIt is for exvs2ib.`));
});

test('reads frontmatter values and lists', () => {
  assert.deepEqual(readFrontmatter('---\ntitle: "A: b"\ngames: [GVS, "EXVS2OB"]\n---\n').data, {
    title: 'A: b',
    games: ['GVS', 'EXVS2OB'],
  });
  assert.ok(readFrontmatter('# No frontmatter').error);
});

test('asks a new tutorial for its tags, and an old one for nothing', () => {
  const source = '---\ntitle: "A"\n---\n\nText.\n';
  assert.equal(checkPage('tutorials/new-page', source, new Set()).length, 3);
  assert.deepEqual(checkPage('tutorials/new-page', source, new Set(['new-page'])), []);
});

test('rejects unknown tags, live versions, and remote images', () => {
  const page = (extra, body = '') => `---\ntitle: "A"\ncategory: models\ngames: [GVS]\nauthors: [someone]\n${extra}---\n\n${body}\n`;
  const problems = (...args) => checkPage('tutorials/new-page', page(...args), new Set());
  assert.deepEqual(problems(''), []);
  assert.match(problems('level: expert\n')[0], /level/);
  assert.match(problems('', 'Works on IB too.')[0], /in operation/);
  assert.match(problems('', '![a](https://example.com/a.png)')[0], /public\/shots/);
  assert.match(problems('', '# Title')[0], /heading/);
  assert.deepEqual(problems('', '```bash\n# a comment\n```'), []);
});

test('only the community rules may name a live version', () => {
  const source = '---\ntitle: "A"\n---\n\nInfinite Boost (IB)\n';
  assert.deepEqual(checkPage('contributing/rules', source, new Set()), []);
  assert.equal(checkPage('contributing/submit', source, new Set()).length, 1);
});

test('keeps game files and big images out of public', () => {
  assert.equal(checkPublicFile('shots/en/a.webp', 1000), undefined);
  assert.match(checkPublicFile('shots/en/a.webp', 2 ** 21), /KB/);
  for (const name of ['a.fhm2d', 'a.zip', 'a.exe', 'shots/en/a.nutexb']) assert.match(checkPublicFile(name, 10), /Only/);
});

test('the form offers exactly the tags the site knows', () => {
  for (const label of Object.values(formLabels)) assert.ok(form.includes(`label: ${label}\n`), label);
  const options = (label) => {
    const block = form.slice(form.indexOf(`label: ${label}\n`));
    return Array.from(block.slice(0, block.indexOf('validations:')).matchAll(/^ {8}- (.+)$/gm), (match) => match[1]);
  };
  assert.deepEqual(options(formLabels.language), Object.keys(languages));
  assert.deepEqual(options(formLabels.category).map((option) => option.replace(/^"/, '').split(':')[0]), [...categories]);
  assert.deepEqual(options(formLabels.games), [...games]);
  assert.deepEqual(Array.from(request.matchAll(/^ {8}- ([A-Z\d]+)$/gm), (match) => match[1]), [...games]);
  assert.deepEqual(options(formLabels.level).map((option) => option.split(' ')[0]), [...levels]);
});

test('turns an issue into a page that passes the check', () => {
  const page = buildPage(issue(), 'someone');
  assert.equal(page.path, 'content/docs/tutorials/recolor-a-shield.en.mdx');
  assert.deepEqual(page.images, [{ url: image, name: 'recolor-a-shield-1' }]);
  assert.match(page.source, /^---\ntitle: "Recolor a shield"\n/);
  assert.match(page.source, /games: \[EXVS2OB, GVS\]\nlevel: beginner\nauthors: \[someone\]/);
  assert.deepEqual(checkPage('tutorials/recolor-a-shield', page.source, new Set()), []);
});

test('writes credits in the page language', () => {
  assert.match(buildPage(issue({ language: '中文', sources: 'Thanks to A' }), 'someone').source, /## 致謝\n\nThanks to A\n$/);
});

test('page text may use the headings of the form', () => {
  const body = `Start\n\n### ${formLabels.category}\n\nsetup\n\n### ${formLabels.rules}\n\nEnd`;
  const { source } = buildPage(issue({ body }), 'someone');
  assert.match(source, /category: materials/);
  assert.match(source, /End\n$/);
});

test('refuses bad names, tags, and answers', () => {
  assert.throws(() => buildPage(issue({ slug: '../../lib/author' }), 'someone'), /file name/);
  assert.throws(() => buildPage(issue({ games: 'Other' }), 'someone'), /Unknown game/);
  assert.throws(() => buildPage(issue({ category: '_No response_' }), 'someone'), /Unknown category/);
  assert.throws(() => buildPage(issue(), 'a]\nfull: true'), /GitHub name/);
  assert.throws(() => buildPage('Hello', 'someone'), /form/);
});

test('accepts only pictures attached to the issue', () => {
  const pasted = localizeImages(`<img width="10" alt="A" src="${image}" />`, 'a');
  assert.equal(pasted.text, '![A](/shots/community/a-1)');
  assert.throws(() => localizeImages('![x](https://example.com/x.png)', 'a'), /Drag/);
  assert.throws(() => localizeImages('<img src="http://169.254.169.254/x">', 'a'), /Drag/);
});

test('page text cannot run code', () => {
  assert.equal(escapeMdx('{process.env}'), '\\{process.env\\}');
  assert.equal(escapeMdx('<script>'), '\\<script>');
  assert.equal(escapeMdx('import x from "y"'), '&#105;mport x from "y"');
  assert.equal(escapeMdx('export const a = 1'), '&#101;xport const a = 1');
  assert.equal(escapeMdx('Use `<HASH>` and `{a}`'), 'Use `<HASH>` and `{a}`');
  assert.equal(escapeMdx('```ts\nimport a\n```\n{b}'), '```ts\nimport a\n```\n\\{b\\}');
});

test('reads the picture type from its bytes', () => {
  assert.equal(imageType(Buffer.from('89504e470d0a1a0a00000000', 'hex')), 'png');
  assert.equal(imageType(Buffer.from('RIFF0000WEBP')), 'webp');
  assert.throws(() => imageType(Buffer.from('<svg onload="">')), /not PNG/);
});
