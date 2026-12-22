import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { Lightbox } from 'fumadocs-ui/components/image-zoom';
import defaultMdxComponents, { createRelativeLink } from 'fumadocs-ui/mdx';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Byline } from '@/components/author-credit';
import { getMDXComponents } from '@/components/mdx';
import { SectionCards } from '@/components/section-cards';
import { TutorialDirectory } from '@/components/tutorial-directory';
import { UsageNotice } from '@/components/usage-notice';
import { pageRef } from '@/lib/credit-seal.mjs';
import { gitConfig } from '@/lib/shared';
import { source } from '@/lib/source';
import { creditJsonLd, creditMetadata } from '@/lib/usage-terms';

export default async function Page(props: PageProps<'/[lang]/docs/[[...slug]]'>) {
  const { slug, lang } = await props.params;
  const page = source.getPage(slug, lang);
  if (!page) notFound();

  const MDX = page.data.body;
  const markdownUrl = `/llms.mdx${page.url}.md`;
  // The middle terms notice goes before the middle `##` heading.
  const sections = page.data.toc.filter((item) => item.depth === 2);
  const middleId = sections[Math.floor(sections.length / 2)]?.url.slice(1);
  const H2 = defaultMdxComponents.h2;
  const ref = pageRef(page.url);

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: creditJsonLd(page.url, ref, page.data.title) }}
      />
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
      <Byline lang={lang} />
      <div className="flex flex-row gap-2 items-center border-b pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover
          markdownUrl={markdownUrl}
          githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/content/docs/${encodeURI(page.path)}`}
        />
      </div>
      <DocsBody data-ref={ref}>
        <UsageNotice kind="lead" lang={lang} />
        <Lightbox>
          <MDX
            components={getMDXComponents({
              // Links to other pages use relative file paths, e.g. `../start/setup.mdx`.
              a: createRelativeLink(source, page),
              h2: (props) =>
                props.id === middleId ? (
                  <>
                    <UsageNotice kind="ai" lang={lang} />
                    <H2 {...props} data-ref={ref} />
                  </>
                ) : (
                  <H2 {...props} data-ref={ref} />
                ),
              SectionCards: () => <SectionCards lang={lang} />,
              TutorialDirectory: () => <TutorialDirectory lang={lang} />,
            })}
          />
        </Lightbox>
        <UsageNotice kind="close" lang={lang} />
      </DocsBody>
    </DocsPage>
  );
}

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/[lang]/docs/[[...slug]]'>): Promise<Metadata> {
  const { slug, lang } = await props.params;
  const page = source.getPage(slug, lang);
  if (!page) notFound();

  return {
    ...creditMetadata(page.url),
    title: page.data.title,
    description: page.data.description,
  };
}
