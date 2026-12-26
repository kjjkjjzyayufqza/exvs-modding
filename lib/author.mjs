// The one place for the authors and the original site. Every credit reads this file.
/** The authors. They hold the copyright together. */
export const authors = [
  { name: 'kjjkjjzyayufqza', url: 'https://github.com/kjjkjjzyayufqza' },
  { name: 'descatal', url: 'https://github.com/descatal' },
];
export const authorNames = authors.map(({ name }) => name).join(', ');

export const site = {
  name: 'EXVS Modding',
  url: 'https://modding.exvsmod.com',
  years: '2026',
};

/** One credit line in no particular language, with the page it belongs to. */
export function creditLine(path = '') {
  return `© ${site.years} ${authorNames} · ${site.name} · ${site.url}${path}`;
}
