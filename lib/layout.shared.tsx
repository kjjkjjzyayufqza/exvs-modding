import { ja } from '@fumadocs/language/ja';
import { zhTW } from '@fumadocs/language/zh-tw';
import { uiTranslations } from 'fumadocs-ui/i18n';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { i18n } from './i18n';
import { appName, gitConfig } from './shared';

export const translations = i18n
  .translations()
  .extend(uiTranslations())
  .preset('zh', zhTW())
  .preset('ja', ja())
  .add({
    en: { displayName: 'English' },
    zh: { displayName: '中文' },
    ja: { displayName: '日本語' },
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
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
