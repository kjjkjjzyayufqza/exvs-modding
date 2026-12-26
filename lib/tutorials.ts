import { source } from './source';
import { groupTutorialItems, tutorialLocale } from './tutorial-navigation';

/** Every tutorial of one language, in category order. */
export function getTutorialGroups(lang: string) {
  const articles = source.getPages(tutorialLocale(lang)).flatMap((page) =>
    page.slugs.length === 2 && page.slugs[0] === 'tutorials'
      ? [{ slug: page.slugs[1], category: page.data.category, item: { title: page.data.title, url: page.url } }]
      : [],
  );
  return groupTutorialItems(articles);
}
