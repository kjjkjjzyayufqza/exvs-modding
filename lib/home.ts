// Texts and data of the home page. Page titles and tutorial counts come from the content.
import type { games } from './community.mjs';
import type { TermsLocale } from './usage-terms';

type GameVersion = { slug: string; tag: (typeof games)[number]; name: string; code: string; year: number; guides: boolean };

type HomeLabels = {
  /** A line breaks only between these parts. */
  title: string[];
  lead: string;
  start: string;
  browse: string;
  before: string;
  after: string;
  compare: string;
  first: string;
  allTutorials: (count: number) => string;
  versions: string;
  hasGuides: string;
  wanted: string;
  topics: string;
  handbook: string;
  write: string;
  writeLead: string;
  steps: [form: string, body: string, review: string];
  submit: string;
  ideas: string;
  rules: string;
};

export const homeLabels: Record<TermsLocale, HomeLabels> = {
  en: {
    title: ['Modding guides', 'for Extreme Vs.'],
    lead: 'From EXVS to EXVS2 Over Boost, written by the community. Anyone can add a page.',
    start: 'Get started',
    browse: 'Browse tutorials',
    before: 'Original',
    after: 'Mod',
    compare: 'Compare the original unit with the mod',
    first: 'Good first tutorials',
    allTutorials: (count) => `All ${count} tutorials`,
    versions: 'Games',
    hasGuides: 'Has tutorials',
    wanted: 'Pages wanted',
    topics: 'Topics',
    handbook: 'Editor handbook',
    write: 'Write a page',
    writeLead: 'Turn one thing you got working into a short page. One language is enough, and you do not need Git.',
    steps: ['Open the form and sign in to GitHub.', 'Write the steps and drop your pictures in.', 'A maintainer checks it and puts it online.'],
    submit: 'Open the form',
    ideas: 'Topics to write',
    rules: 'Community rules',
  },
  zh: {
    title: ['Extreme Vs. 系列', 'mod 教學'],
    lead: '從無印 EXVS 到 EXVS2 Over Boost，由社群共同撰寫。任何人都可以投稿。',
    start: '開始使用',
    browse: '瀏覽教學',
    before: '原版',
    after: 'Mod',
    compare: '比較原版機體與 mod',
    first: '適合入門的教學',
    allTutorials: (count) => `全部 ${count} 篇教學`,
    versions: '各代作品',
    hasGuides: '已有教學',
    wanted: '徵稿中',
    topics: '教學主題',
    handbook: '編輯器手冊',
    write: '寫一篇教學',
    writeLead: '把你成功做到的一件事寫成短短一頁。只寫一種語言就可以，也不需要會 Git。',
    steps: ['打開表單，登入 GitHub。', '寫下步驟，把圖片拖進去。', '維護者檢查後就會上線。'],
    submit: '打開投稿表單',
    ideas: '徵稿主題',
    rules: '社群規則',
  },
  ja: {
    title: ['Extreme Vs.', 'シリーズの', 'mod ガイド'],
    lead: '初代 EXVS から EXVS2 Over Boost まで、コミュニティで書いています。誰でも投稿できます。',
    start: 'はじめる',
    browse: 'チュートリアルを見る',
    before: '元の機体',
    after: 'Mod',
    compare: '元の機体と mod を比べる',
    first: '最初におすすめのチュートリアル',
    allTutorials: (count) => `全 ${count} 本のチュートリアル`,
    versions: '対象作品',
    hasGuides: 'チュートリアルあり',
    wanted: '募集中',
    topics: 'チュートリアルの分野',
    handbook: 'エディターの手引き',
    write: 'ページを書く',
    writeLead: 'うまくできたことを一つ、短いページにまとめてください。言語は一つでよく、Git も不要です。',
    steps: ['フォームを開き、GitHub にサインインする。', '手順を書き、画像をドラッグして入れる。', '管理者が確認して公開する。'],
    submit: '投稿フォームを開く',
    ideas: '募集中のテーマ',
    rules: 'コミュニティのルール',
  },
};

/** Oldest first. `guides` marks the games of the older tutorials, which have no `games:` tag. */
export const gameVersions = [
  { slug: 'exvs', tag: 'EXVS', name: 'Extreme Vs.', code: 'EXVS', year: 2010, guides: false },
  { slug: 'full-boost', tag: 'FB', name: 'Full Boost', code: 'FB', year: 2012, guides: false },
  { slug: 'maxi-boost', tag: 'MB', name: 'Maxi Boost', code: 'MB', year: 2014, guides: false },
  { slug: 'force', tag: 'FORCE', name: 'EXVS Force', code: 'Force', year: 2015, guides: false },
  { slug: 'maxi-boost-on', tag: 'MBON', name: 'Maxi Boost ON', code: 'MBON', year: 2016, guides: true },
  { slug: 'gvs', tag: 'GVS', name: 'Gundam Versus', code: 'GVS', year: 2017, guides: true },
  { slug: 'exvs2', tag: 'EXVS2', name: 'EXVS2', code: 'VS2', year: 2018, guides: true },
  { slug: 'cross-boost', tag: 'EXVS2XB', name: 'EXVS2 XBoost', code: 'XB', year: 2021, guides: true },
  { slug: 'over-boost', tag: 'EXVS2OB', name: 'EXVS2 Over Boost', code: 'OB', year: 2023, guides: true },
] as const satisfies readonly GameVersion[];
