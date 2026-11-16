import { defineI18n } from 'fumadocs-core/i18n';

// Pages are `<name>.en.mdx`, `<name>.zh.mdx`, `<name>.ja.mdx`.
export const i18n = defineI18n({
  defaultLanguage: 'en',
  languages: ['en', 'zh', 'ja'],
});

// Value of the HTML `lang` attribute. Chinese pages are Traditional Chinese.
export const htmlLang: Record<string, string> = { en: 'en', zh: 'zh-TW', ja: 'ja' };
