import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { TutorialDirectoryAnchor } from '@/components/tutorial-directory-anchor';
import { source } from '@/lib/source';
import { groupTutorialItems, tutorialLocale } from '@/lib/tutorial-navigation';

const labels = {
  en: 'Tutorial topics',
  zh: '教學主題',
  ja: 'チュートリアルの分野',
} as const;

export function TutorialDirectory({ lang }: { lang: string }) {
  const locale = tutorialLocale(lang);
  const articles = source.getPages(locale).flatMap((page) => (
    page.slugs.length === 2 && page.slugs[0] === 'tutorials'
      ? [{ slug: page.slugs[1], category: page.data.category, item: { title: page.data.title, url: page.url } }]
      : []
  ));

  return (
    <nav aria-label={labels[locale]} className="not-prose grid max-w-5xl gap-3">
      <TutorialDirectoryAnchor />
      {groupTutorialItems(articles).map(({ category, items }) => (
        <details
          className="group scroll-mt-24 rounded-xl border border-fd-border bg-fd-card text-fd-card-foreground"
          data-tutorial-category={category.id}
          key={category.id}
          name="tutorial-catalog"
          suppressHydrationWarning
        >
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 hover:bg-fd-accent focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
            <span className="min-w-0">
              <span className="block break-words text-base font-semibold">{category.label[locale]}</span>
              <span className="mt-1 block break-words text-sm leading-snug text-fd-muted-foreground">
                {category.description[locale]}
              </span>
            </span>
            <ChevronDown aria-hidden className="size-4 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
          </summary>
          <ul
            className="grid scroll-mt-36 gap-1 border-t border-fd-border p-2 sm:grid-cols-2"
            id={category.id}
          >
            {items.map((item) => (
              <li className="min-w-0" key={item.url}>
                <Link
                  className="flex min-h-10 items-center rounded-md px-2.5 py-1.5 text-sm leading-snug wrap-anywhere hover:bg-fd-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
                  href={item.url}
                  prefetch={false}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </nav>
  );
}
