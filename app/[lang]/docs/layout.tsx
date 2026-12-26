import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import { source } from '@/lib/source';
import { groupTutorialPageTree } from '@/lib/tutorial-navigation';

export default async function Layout({ params, children }: LayoutProps<'/[lang]/docs'>) {
  const { lang } = await params;
  const categoryOf = (slug: string) => source.getPage(['tutorials', slug], lang)?.data.category;

  return (
    <DocsLayout {...baseOptions(lang)} tree={groupTutorialPageTree(source.getPageTree(lang), lang, categoryOf)}>
      {children}
    </DocsLayout>
  );
}
