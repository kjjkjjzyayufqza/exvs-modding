import { asTermsLocale, terms, termsHtmlLang, type Line, type NoticeKind } from '@/lib/usage-terms';

export function TermsLine({ line }: { line: Line }) {
  return line.map((run, i) =>
    typeof run === 'string' ? (
      run
    ) : (
      <strong key={i} className="usage-red">
        {run.red}
      </strong>
    ),
  );
}

// One-line terms notice inside a page, in the page language.
export function UsageNotice({ kind, lang }: { kind: NoticeKind; lang: string }) {
  const locale = asTermsLocale(lang);
  return (
    <aside className="usage-notice" lang={termsHtmlLang(locale)}>
      <TermsLine line={terms[locale].notices[kind]} />
    </aside>
  );
}
