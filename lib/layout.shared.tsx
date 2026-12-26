import { ja } from '@fumadocs/language/ja';
import { zhTW } from '@fumadocs/language/zh-tw';
import { uiTranslations } from 'fumadocs-ui/i18n';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { i18n } from './i18n';
import { pageLabels } from './page-labels';
import { appName, repoUrl } from './shared';
import { asTermsLocale, terms } from './usage-terms';

const promptKey = 'Read {url}, I want to ask questions about it.(page actions)';

export const translations = i18n
  .translations()
  .extend(uiTranslations())
  .preset('zh', zhTW())
  .preset('ja', ja())
  .add({
    // The "Open in" AI links carry the terms in their prompt.
    en: { displayName: 'English', [promptKey]: terms.en.prompt },
    zh: { displayName: '中文', [promptKey]: terms.zh.prompt },
    ja: { displayName: '日本語', [promptKey]: terms.ja.prompt },
  });

export function baseOptions(locale: string): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          {/* The mark has black lettering. Dark mode flips it to white and keeps the violet. */}
          <img src="/mark.png" alt="" width={24} height={24} className="dark:invert dark:hue-rotate-180" />
          {appName}
        </>
      ),
      url: `/${locale}`,
    },
    links: [{ text: pageLabels[asTermsLocale(locale)].contribute, url: `/${locale}/docs/contributing` }],
    githubUrl: repoUrl,
  };
}
