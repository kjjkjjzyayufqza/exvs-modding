// Locale table for tags, contributor credit, and the links that change a page.
import type { levels } from './community.mjs';
import { repoUrl } from './shared';
import type { TermsLocale } from './usage-terms';

export type Level = (typeof levels)[number];

type PageLabels = {
  contribute: string;
  pageBy: string;
  siteBy: string;
  tags: string;
  levels: Record<Level, string>;
  edit: string;
  report: string;
  submit: string;
};

export const pageLabels: Record<TermsLocale, PageLabels> = {
  en: {
    contribute: 'Contribute',
    pageBy: 'Page by ',
    siteBy: 'Site by ',
    tags: 'Tags',
    levels: { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' },
    edit: 'Edit this page',
    report: 'Report a problem',
    submit: 'Submit a page',
  },
  zh: {
    contribute: '參與投稿',
    pageBy: '本頁作者：',
    siteBy: '網站作者：',
    tags: '標籤',
    levels: { beginner: '入門', intermediate: '進階', advanced: '高階' },
    edit: '編輯本頁',
    report: '回報問題',
    submit: '投稿新頁面',
  },
  ja: {
    contribute: '投稿する',
    pageBy: 'このページの作者：',
    siteBy: 'サイト作者：',
    tags: 'タグ',
    levels: { beginner: '初級', intermediate: '中級', advanced: '上級' },
    edit: 'このページを編集',
    report: '問題を報告',
    submit: '新しいページを投稿',
  },
};

/** A GitHub issue form. `answers` fills fields by their id. */
export function issueFormUrl(form: string, answers: Record<string, string> = {}): string {
  return `${repoUrl}/issues/new?${new URLSearchParams({ template: form, ...answers })}`;
}
