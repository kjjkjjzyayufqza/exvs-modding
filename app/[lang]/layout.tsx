import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { i18nProvider } from 'fumadocs-ui/i18n';
import { CreditScripts, SiteFooter } from '@/components/author-credit';
import { CopyNotice } from '@/components/copy-notice';
import { CreditGuard } from '@/components/credit-guard';
import { Provider } from '@/components/provider';
import { UsageGate } from '@/components/usage-gate';
import { htmlLang, i18n } from '@/lib/i18n';
import { translations } from '@/lib/layout.shared';
import { appName } from '@/lib/shared';
import { creditMetadata } from '@/lib/usage-terms';
import '../global.css';

const inter = Inter({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  ...creditMetadata(),
  title: { template: `%s | ${appName}`, default: appName },
  icons: { icon: '/favicon.png', apple: '/icon-128.png' },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang }));
}

export default async function Layout({ params, children }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;

  return (
    <html lang={htmlLang[lang] ?? lang} className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <UsageGate lang={lang} />
        <CreditScripts />
        <Provider i18n={i18nProvider(translations, lang)}>{children}</Provider>
        <SiteFooter lang={lang} />
        <CopyNotice lang={lang} />
        <CreditGuard />
      </body>
    </html>
  );
}
