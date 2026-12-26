import { issueFormUrl, pageLabels } from '@/lib/page-labels';
import { gitConfig, repoUrl } from '@/lib/shared';
import { asTermsLocale } from '@/lib/usage-terms';

// Links under a page: edit it on GitHub, report a problem, or submit a new page.
export function PageActions({ lang, file, url }: { lang: string; file: string; url: string }) {
  const labels = pageLabels[asTermsLocale(lang)];
  const links = [
    { label: labels.edit, href: `${repoUrl}/edit/${gitConfig.branch}/content/docs/${encodeURI(file)}` },
    { label: labels.report, href: issueFormUrl('2-fix-page.yml', { page: url }) },
    { label: labels.submit, href: issueFormUrl('1-submit-page.yml') },
  ];

  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 border-t pt-4 text-sm">
      {links.map(({ label, href }) => (
        <li key={href}>
          <a href={href} className="font-medium underline underline-offset-4">
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
