import Link from 'next/link';
import type { ReactNode } from 'react';
import { source } from '@/lib/source';
import { getTutorialIndexHref, tutorialCategories, tutorialLocale } from '@/lib/tutorial-navigation';

interface Section {
  key: string;
  name: ReactNode;
  icon?: ReactNode;
  links: { url: string; name: ReactNode }[];
}

// One card per top-level folder or page of the sidebar, in sidebar order.
export function SectionCards({ lang }: { lang: string }) {
  const home = source.getPage([], lang)?.url;
  const sections: Section[] = [];

  for (const node of source.getPageTree(lang).children) {
    if (node.type === 'folder' && node.index?.url === getTutorialIndexHref(lang)) {
      const locale = tutorialLocale(lang);
      sections.push({
        key: node.index.url,
        name: node.name,
        icon: node.icon,
        links: [
          { url: node.index.url, name: node.index.name },
          ...tutorialCategories.map((category) => ({
            url: getTutorialIndexHref(lang, category.id),
            name: category.label[locale],
          })),
        ],
      });
    } else if (node.type === 'folder') {
      const links = node.children.flatMap((child) => (child.type === 'page' ? [child] : []));
      sections.push({ key: node.$id ?? links[0]?.url ?? '', name: node.name, icon: node.icon, links });
    } else if (node.type === 'page' && node.url !== home) {
      sections.push({ key: node.url, name: node.name, icon: node.icon, links: [node] });
    }
  }

  return (
    <div className="not-prose grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {sections.map((section) => (
        <section key={section.key} className="rounded-xl border bg-fd-card p-4 text-fd-card-foreground">
          <h2 className="flex items-center gap-2 text-sm font-medium [&_svg]:size-4 [&_svg]:text-fd-primary">
            {section.icon}
            {section.name}
          </h2>
          <ul className="mt-3 flex flex-col gap-1">
            {section.links.map((link) => (
              <li key={link.url}>
                <Link
                  href={link.url}
                  className="block rounded-md px-2 py-1 -mx-2 text-sm text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
