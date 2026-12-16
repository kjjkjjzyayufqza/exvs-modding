import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { i18nProvider } from 'fumadocs-ui/i18n';
import { CopyNotice } from '@/components/copy-notice';
import { Provider } from '@/components/provider';
import { UsageGate } from '@/components/usage-gate';
import { htmlLang, i18n } from '@/lib/i18n';
import { translations } from '@/lib/layout.shared';
import { appName } from '@/lib/shared';
import { usageMetadata, termsJsonLd } from '@/lib/usage-terms';
import '../global.css';

const inter = Inter({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: { template: `%s | ${appName}`, default: appName },
  icons: { icon: '/favicon.png', apple: '/icon-128.png' },
  other: usageMetadata(),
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: termsJsonLd(appName) }} />
        <Provider i18n={i18nProvider(translations, lang)}>{children}</Provider>
        <CopyNotice lang={lang} />
      </body>
    </html>
  );
}
