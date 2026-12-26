'use client';
import { useEffect, useRef, useState } from 'react';
import { TermsLine } from '@/components/usage-notice';
import { localeOrder, terms, termsHtmlLang } from '@/lib/usage-terms';

// Terms dialog over 90% of the screen on every page load. Nothing is stored, so a refresh shows it again.
export function UsageGate({ lang }: { lang: string }) {
  const [open, setOpen] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const gate = ref.current;
    if (!open || !gate) return;
    const rest = Array.from(document.body.children).filter(
      (el) => el !== gate && !el.hasAttribute('data-credit-bar') && !el.hasAttribute('hidden'),
    );
    for (const el of rest) el.setAttribute('inert', '');
    gate.querySelector<HTMLElement>('#usage-gate-title')?.focus();
    return () => {
      for (const el of rest) el.removeAttribute('inert');
    };
  }, [open]);

  if (!open) return null;

  return (
    <div ref={ref} className="usage-gate" role="dialog" aria-modal="true" aria-labelledby="usage-gate-title">
      <div className="usage-gate-panel">
        <div className="usage-gate-body">
          {localeOrder(lang).map((locale, i) => {
            const t = terms[locale];
            return (
              <section key={locale} lang={termsHtmlLang(locale)}>
                <h2 id={i === 0 ? 'usage-gate-title' : undefined} tabIndex={i === 0 ? -1 : undefined}>
                  {t.heading}
                </h2>
                <p>{t.intro}</p>
                <ol>
                  {t.clauses.map((clause, j) => (
                    <li key={j}>
                      <TermsLine line={clause} />
                    </li>
                  ))}
                </ol>
                <p className="usage-gate-outro">{t.outro}</p>
              </section>
            );
          })}
          <button type="button" className="usage-gate-agree" onClick={() => setOpen(false)}>
            AGREE
          </button>
        </div>
      </div>
    </div>
  );
}
