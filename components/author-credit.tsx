import { Fragment } from 'react';
import { author, holders, site } from '@/lib/author.mjs';
import { guardCredit } from '@/lib/credit-guard';
import { sealCredit } from '@/lib/credit-seal.mjs';
import { pageLabels } from '@/lib/page-labels';
import { asTermsLocale, creditJsonLd, terms, termsHtmlLang } from '@/lib/usage-terms';
import { TermsLine } from './usage-notice';

const linkClass = 'notranslate font-medium text-fd-foreground underline underline-offset-4';

function AuthorLink() {
  return (
    <a href={author.url} rel="author" translate="no" className={linkClass}>
      {author.name}
    </a>
  );
}

function HolderLinks() {
  return holders.map(({ name, url }, i) => (
    <Fragment key={name}>
      {i > 0 && ', '}
      <a href={url} translate="no" className={linkClass}>
        {name}
      </a>
    </Fragment>
  ));
}

// Author and copyright under a page title. A community page names its writers first.
export function Byline({ lang, contributors = [] }: { lang: string; contributors?: string[] }) {
  const locale = asTermsLocale(lang);
  const labels = pageLabels[locale];
  return (
    <p className="text-sm text-fd-muted-foreground">
      {contributors.length > 0 && labels.pageBy}
      {contributors.map((login, i) => (
        <Fragment key={login}>
          {i > 0 && ', '}
          <a href={`https://github.com/${login}`} translate="no" className={linkClass}>
            {login}
          </a>
        </Fragment>
      ))}
      {contributors.length > 0 ? (
        ` · ${labels.site}`
      ) : (
        <>
          {terms[locale].labels.author}
          <AuthorLink />
          {' · '}
        </>
      )}
      {`© ${site.years} `}
      <HolderLinks />
    </p>
  );
}

// Credit at the end of every page.
export function SiteFooter({ lang }: { lang: string }) {
  const locale = asTermsLocale(lang);
  const { labels, notices } = terms[locale];
  return (
    <footer
      data-credit=""
      lang={termsHtmlLang(locale)}
      className="flex flex-col gap-2 border-t px-4 py-6 text-center text-sm text-fd-muted-foreground"
    >
      <p>
        {`© ${site.years} `}
        <HolderLinks />
        {` · ${site.name} · ${labels.original}`}
        <a href={site.url} translate="no" className={linkClass}>
          {new URL(site.url).hostname}
        </a>
      </p>
      <p>
        <TermsLine line={notices.credit.slice(1)} />
      </p>
      <p>
        {`${labels.rights} `}
        <a href={`/${locale}/docs/copyright`} className="underline underline-offset-4">
          {labels.details}
        </a>
      </p>
    </footer>
  );
}

// Structured data and the inline copy of the guard. Both sit in the HTML, so a saved page keeps them.
export function CreditScripts() {
  return (
    <>
      <link rel="license" href={`${site.url}/en/docs/copyright`} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: creditJsonLd() }} />
      <script
        dangerouslySetInnerHTML={{ __html: `(${guardCredit.toString()})(${JSON.stringify(sealCredit(37))})` }}
      />
    </>
  );
}
