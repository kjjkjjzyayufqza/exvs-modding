// The one place for the author name and the original site. Every credit reads this file.
export const author = {
  name: 'kjjkjjzyayufqza',
  url: 'https://github.com/kjjkjjzyayufqza',
};

export const site = {
  name: 'EXVS Modding',
  url: 'https://modding.exvsmod.com',
  years: '2026',
};

/** One credit line in no particular language, with the page it belongs to. */
export function creditLine(path = '') {
  return `© ${site.years} ${author.name} · ${site.name} · ${site.url}${path}`;
}
