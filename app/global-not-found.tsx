import type { Metadata } from 'next';
import { CreditScripts, SiteFooter } from '@/components/author-credit';
import { site } from '@/lib/author.mjs';
import { creditMetadata, terms, termsHtmlLang, termsLocales } from '@/lib/usage-terms';
import './global.css';

export const metadata: Metadata = { ...creditMetadata(), title: `404 | ${site.name}` };

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <CreditScripts />
        <main className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center">
          <h1 className="text-3xl font-semibold tracking-tight">404</h1>
          {termsLocales.map((locale) => (
            <p key={locale} lang={termsHtmlLang(locale)}>
              {`${terms[locale].labels.notFound} `}
              <a href={`/${locale}`} className="underline underline-offset-4">
                {terms[locale].labels.home}
              </a>
            </p>
          ))}
        </main>
        <SiteFooter lang="en" />
      </body>
    </html>
  );
}
