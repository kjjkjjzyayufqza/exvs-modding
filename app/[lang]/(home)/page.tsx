import type { Metadata } from 'next';
import Link from 'next/link';
import { Fragment } from 'react';
import { ArrowRight } from 'lucide-react';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { Byline } from '@/components/author-credit';
import { CompareSlider } from '@/components/compare-slider';
import { FirstTutorials, GameTimeline, getTutorial, Handbook, TopicGrid, WritePanel } from '@/components/home-sections';
import { UsageNotice } from '@/components/usage-notice';
import { cn } from '@/lib/cn';
import { homeLabels } from '@/lib/home';
import { getTutorialIndexHref } from '@/lib/tutorial-navigation';
import { asTermsLocale, creditMetadata } from '@/lib/usage-terms';

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
  return creditMetadata(`/${(await params).lang}`);
}

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  const labels = homeLabels[asTermsLocale(lang)];
  const recolor = getTutorial('recolor', lang);

  return (
    <div className="mx-auto flex w-full max-w-(--fd-layout-width) flex-col gap-20 px-4 pt-10 pb-20 md:gap-28 md:pt-16 [&:lang(ja)]:[line-break:strict] [&:lang(ja)]:[word-break:auto-phrase]">
      <div className="flex flex-col gap-10">
        <div className="grid items-center gap-10 lg:grid-cols-[5fr_6fr] lg:gap-14">
          <div className="flex flex-col items-start gap-6">
            <h1 className="text-4xl leading-[1.15] font-semibold text-balance md:text-5xl md:leading-[1.15] lg:text-6xl lg:leading-[1.1] [&:lang(en)]:tracking-tight">
              {labels.title.map((part) => (
                <Fragment key={part}>
                  <span className="inline-block">{part}</span>{' '}
                </Fragment>
              ))}
            </h1>
            <p className="max-w-prose text-lg leading-relaxed text-pretty text-fd-muted-foreground">{labels.lead}</p>
            <div className="flex flex-wrap gap-3">
              <Link href={`/${lang}/docs/start/install`} className={cn(buttonVariants({ variant: 'primary' }), 'px-5 py-2.5 text-base')}>
                {labels.start}
              </Link>
              <Link href={getTutorialIndexHref(lang)} className={cn(buttonVariants({ variant: 'outline' }), 'bg-white px-5 py-2.5 text-base dark:bg-fd-card')}>
                {labels.browse}
              </Link>
            </div>
            <Byline lang={lang} />
          </div>
          <figure className="overflow-hidden rounded-2xl border bg-white shadow-xl shadow-black/5 dark:bg-fd-card">
            <CompareSlider
              before={{ src: '/shots/home/recolor-before.webp', label: labels.before }}
              after={{ src: '/shots/home/recolor-after.webp', label: labels.after }}
              width={1200}
              height={960}
              label={labels.compare}
            />
            <figcaption>
              <Link href={recolor.url} className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-fd-accent focus-visible:outline-2 focus-visible:-outline-offset-2">
                <span className="flex flex-col gap-0.5">
                  <span className="font-semibold">{recolor.title}</span>
                  <span className="text-sm text-fd-muted-foreground">{recolor.description}</span>
                </span>
                <ArrowRight aria-hidden className="size-5 shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
              </Link>
            </figcaption>
          </figure>
        </div>
        <UsageNotice kind="lead" lang={lang} />
      </div>
      <FirstTutorials lang={lang} />
      <GameTimeline lang={lang} />
      <TopicGrid lang={lang} />
      <Handbook lang={lang} />
      <WritePanel lang={lang} />
      <UsageNotice kind="close" lang={lang} />
    </div>
  );
}
