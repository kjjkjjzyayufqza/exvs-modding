import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { homeLabels } from '@/lib/home';
import { baseOptions } from '@/lib/layout.shared';
import { getTutorialIndexHref } from '@/lib/tutorial-navigation';
import { asTermsLocale } from '@/lib/usage-terms';

export default async function Layout({ params, children }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  const { links = [], ...options } = baseOptions(lang);
  const labels = homeLabels[asTermsLocale(lang)];

  return (
    <HomeLayout
      {...options}
      links={[
        { text: labels.topics, url: getTutorialIndexHref(lang) },
        { text: labels.versions, url: `/${lang}/docs/versions` },
        ...links,
      ]}
      className="[--color-fd-muted-foreground:hsl(0_0%_38%)] [--fd-layout-width:76rem] dark:[--color-fd-muted-foreground:hsl(0_0%_66%)]"
    >
      {children}
    </HomeLayout>
  );
}
