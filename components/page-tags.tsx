import Link from 'next/link';
import { type Level, pageLabels } from '@/lib/page-labels';
import { getTutorialCategoryLabel, getTutorialIndexHref, type TutorialCategoryId } from '@/lib/tutorial-navigation';
import { asTermsLocale } from '@/lib/usage-terms';

const tagClass = 'rounded-md border px-2 py-0.5';

interface PageTagsProps {
  lang: string;
  category?: TutorialCategoryId;
  games?: string[];
  level?: Level;
}

// Category, games, and level of a page. A page without tags shows nothing.
export function PageTags({ lang, category, games = [], level }: PageTagsProps) {
  if (!category && games.length === 0 && !level) return null;
  const labels = pageLabels[asTermsLocale(lang)];

  return (
    <ul aria-label={labels.tags} className="flex flex-wrap gap-2 text-sm text-fd-muted-foreground">
      {category && (
        <li>
          <Link
            href={getTutorialIndexHref(lang, category)}
            className={`${tagClass} block transition-colors hover:bg-fd-accent hover:text-fd-accent-foreground`}
          >
            {getTutorialCategoryLabel(category, lang)}
          </Link>
        </li>
      )}
      {games.map((game) => (
        <li key={game} className={tagClass}>
          {game}
        </li>
      ))}
      {level && <li className={tagClass}>{labels.levels[level]}</li>}
    </ul>
  );
}
