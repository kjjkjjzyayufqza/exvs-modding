import {
  ArrowRight,
  AudioLines,
  Box,
  Clapperboard,
  Flag,
  FolderCog,
  LayoutDashboard,
  ListChecks,
  type LucideIcon,
  Map,
  Palette,
  Rocket,
  Swords,
  Table2,
} from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { buttonVariants } from 'fumadocs-ui/components/ui/button';
import { cn } from '@/lib/cn';
import { gameVersions, homeLabels } from '@/lib/home';
import { issueFormUrl } from '@/lib/page-labels';
import { source } from '@/lib/source';
import { getTutorialIndexHref, tutorialCategories, type TutorialCategoryId } from '@/lib/tutorial-navigation';
import { getTutorialGroups } from '@/lib/tutorials';
import { asTermsLocale } from '@/lib/usage-terms';

const surface = 'border bg-white dark:bg-fd-card';
const moreLink = 'inline-flex items-center gap-1 text-sm font-medium text-fd-muted-foreground transition-colors hover:text-fd-foreground';

const topicIcons: Record<TutorialCategoryId, LucideIcon> = {
  setup: FolderCog,
  models: Box,
  tables: Table2,
  materials: Palette,
  motion: Clapperboard,
  scenes: Map,
  hud: LayoutDashboard,
  audio: AudioLines,
  missions: Flag,
  validation: ListChecks,
  gvs: Swords,
  mbon: Rocket,
};

export function getTutorial(slug: string, lang: string) {
  const page = source.getPage(['tutorials', slug], lang);
  if (!page) throw new Error(`The home page links to a missing tutorial: ${slug}`);
  return { title: page.data.title, description: page.data.description, url: page.url };
}

function Section({ id, title, aside, children }: { id: string; title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <h2 id={id} className="text-2xl font-semibold text-balance md:text-3xl">
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

function PictureCard({ slug, image, lang, wide }: { slug: string; image: string; lang: string; wide?: boolean }) {
  const { title, description, url } = getTutorial(slug, lang);
  return (
    <Link
      href={url}
      className={cn(
        surface,
        'group grid overflow-hidden rounded-2xl transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4',
        wide ? 'grid-rows-[1fr_auto] lg:row-span-2' : 'sm:grid-cols-2',
      )}
    >
      <span className={cn('relative block overflow-hidden', wide ? 'aspect-[16/11] lg:aspect-auto' : 'aspect-[16/11] sm:aspect-auto sm:min-h-52')}>
        <img
          src={`/shots/home/${image}.webp`}
          alt=""
          loading="lazy"
          className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
        />
      </span>
      <span className="flex flex-col justify-center gap-1.5 p-5">
        <span className="text-lg font-semibold text-balance">{title}</span>
        <span className="text-sm leading-relaxed text-pretty text-fd-muted-foreground">{description}</span>
      </span>
    </Link>
  );
}

export function FirstTutorials({ lang }: { lang: string }) {
  const labels = homeLabels[asTermsLocale(lang)];
  const count = getTutorialGroups(lang).reduce((sum, { items }) => sum + items.length, 0);

  return (
    <Section
      id="first"
      title={labels.first}
      aside={
        <Link href={getTutorialIndexHref(lang)} className={moreLink}>
          {labels.allTutorials(count)}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      }
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <PictureCard slug="stage-object" image="stage-object" lang={lang} wide />
        <PictureCard slug="weapon-ammo" image="weapon-ammo" lang={lang} />
        <PictureCard slug="preview-camera-clip-and-edit-fov" image="camera-fov" lang={lang} />
      </div>
    </Section>
  );
}

function Dot({ filled }: { filled: boolean }) {
  return (
    <span
      aria-hidden
      className={cn('block size-3 shrink-0 rounded-full border-2 border-fd-foreground', filled ? 'bg-fd-foreground' : 'bg-fd-background')}
    />
  );
}

// Every covered game on one line, oldest first. Small screens get a list.
export function GameTimeline({ lang }: { lang: string }) {
  const labels = homeLabels[asTermsLocale(lang)];
  const tagged = new Set(source.getPages(lang).flatMap((page) => page.data.games ?? []));
  const versions = gameVersions.map((game) => ({ ...game, guides: game.guides || tagged.has(game.tag) }));

  return (
    <Section
      id="games"
      title={labels.versions}
      aside={
        <ul className="flex gap-5 text-sm text-fd-muted-foreground">
          <li className="flex items-center gap-2">
            <Dot filled />
            {labels.hasGuides}
          </li>
          <li className="flex items-center gap-2">
            <Dot filled={false} />
            {labels.wanted}
          </li>
        </ul>
      }
    >
      <ol className="relative grid before:absolute before:inset-y-5 before:start-[0.3125rem] before:w-0.5 before:bg-fd-border lg:grid-cols-9 lg:before:inset-x-0 lg:before:inset-y-auto lg:before:top-[0.3125rem] lg:before:h-0.5 lg:before:w-auto">
        {versions.map(({ slug, name, code, year, guides }) => (
          <li key={slug}>
            <Link
              href={`/${lang}/docs/versions/${slug}`}
              className="group relative flex items-center gap-4 rounded-md py-3 focus-visible:outline-2 focus-visible:outline-offset-2 lg:flex-col lg:items-start lg:gap-3 lg:py-0 lg:pe-2"
            >
              <Dot filled={guides} />
              <span className="flex flex-1 items-baseline gap-3 lg:flex-col lg:gap-0.5">
                <span className="text-sm text-fd-muted-foreground tabular-nums">{year}</span>
                <span className="text-lg font-semibold underline-offset-4 group-hover:underline max-lg:min-w-16">{code}</span>
                <span className="text-sm leading-snug text-fd-muted-foreground">{name}</span>
              </span>
              <span className="sr-only">{guides ? labels.hasGuides : labels.wanted}</span>
            </Link>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function TopicGrid({ lang }: { lang: string }) {
  const locale = asTermsLocale(lang);
  const counts = new globalThis.Map(getTutorialGroups(lang).map(({ category, items }) => [category.id, items.length]));

  return (
    <Section id="topics" title={homeLabels[locale].topics}>
      <ul className="grid gap-px overflow-hidden rounded-2xl border bg-fd-border sm:grid-cols-2 lg:grid-cols-3">
        {tutorialCategories.map(({ id, label, description }) => {
          const Icon = topicIcons[id];
          return (
            <li key={id} className="bg-fd-background">
              <Link
                href={getTutorialIndexHref(lang, id)}
                className="flex h-full flex-col gap-2 bg-white p-5 transition-colors hover:bg-fd-accent focus-visible:outline-2 focus-visible:-outline-offset-2 dark:bg-fd-card dark:hover:bg-fd-accent"
              >
                <span className="flex items-center gap-2.5">
                  <Icon aria-hidden className="size-4.5 shrink-0" />
                  <span className="font-semibold">{label[locale]}</span>
                  <span className="ms-auto text-sm text-fd-muted-foreground tabular-nums">{counts.get(id) ?? 0}</span>
                </span>
                <span className="text-sm leading-relaxed text-pretty text-fd-muted-foreground">{description[locale]}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

const handbookFolders = ['start', 'workflow', 'editors'];

export function Handbook({ lang }: { lang: string }) {
  const tree = source.getPageTree(lang);
  const groups = handbookFolders.map((folder) => {
    for (const node of tree.children) {
      if (node.type !== 'folder') continue;
      const links = node.children.flatMap((child) => (child.type === 'page' ? [child] : []));
      if (links[0]?.url.startsWith(`/${lang}/docs/${folder}/`)) return { folder, name: node.name, icon: node.icon, links };
    }
    throw new Error(`The home page links to a missing folder: ${folder}`);
  });

  return (
    <Section id="handbook" title={homeLabels[asTermsLocale(lang)].handbook}>
      <div className="grid gap-8 sm:grid-cols-3">
        {groups.map(({ folder, name, icon, links }) => (
          <div key={folder} className="border-t pt-4">
            <h3 className="flex items-center gap-2 font-semibold [&_svg]:size-4.5">
              {icon}
              {name}
            </h3>
            <ul className="mt-2">
              {links.map((link) => (
                <li key={link.url}>
                  <Link
                    href={link.url}
                    className="block py-1.5 text-fd-muted-foreground underline-offset-4 transition-colors hover:text-fd-foreground hover:underline"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function WritePanel({ lang }: { lang: string }) {
  const labels = homeLabels[asTermsLocale(lang)];
  const contributing = `/${lang}/docs/contributing`;

  return (
    <section aria-labelledby="write" className={cn(surface, 'grid gap-8 rounded-2xl p-6 md:p-10 lg:grid-cols-2 lg:gap-16')}>
      <div className="flex flex-col items-start gap-4">
        <h2 id="write" className="text-2xl font-semibold md:text-3xl">
          {labels.write}
        </h2>
        <p className="max-w-prose leading-relaxed text-pretty text-fd-muted-foreground">{labels.writeLead}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
          <a href={issueFormUrl('1-submit-page.yml')} className={cn(buttonVariants({ variant: 'primary' }), 'px-4 py-2.5')}>
            {labels.submit}
          </a>
          <Link href={`${contributing}/topics`} className={moreLink}>
            {labels.ideas}
          </Link>
          <Link href={`${contributing}/rules`} className={moreLink}>
            {labels.rules}
          </Link>
        </div>
      </div>
      <ol className="flex flex-col justify-center divide-y">
        {labels.steps.map((step, i) => (
          <li key={step} className="flex items-baseline gap-4 py-4">
            <span className="text-sm text-fd-muted-foreground tabular-nums">{i + 1}</span>
            {step}
          </li>
        ))}
      </ol>
    </section>
  );
}
