import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Byline } from '@/components/author-credit';
import { SectionCards } from '@/components/section-cards';
import { UsageNotice } from '@/components/usage-notice';
import { source } from '@/lib/source';
import { creditMetadata } from '@/lib/usage-terms';

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
  return creditMetadata(`/${(await params).lang}`);
}

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  const page = source.getPage([], lang);
  if (!page) notFound();

  return (
    <main className="mx-auto flex w-full max-w-fd-container flex-col gap-10 px-4 py-16 md:py-24">
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{page.data.title}</h1>
        <p className="text-fd-muted-foreground md:text-lg">{page.data.description}</p>
        <Byline lang={lang} />
      </div>
      <UsageNotice kind="lead" lang={lang} />
      <SectionCards lang={lang} />
      <UsageNotice kind="close" lang={lang} />
    </main>
  );
}
