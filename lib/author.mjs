// The one place for the author, the copyright holders, and the original site. Every credit reads this file.
export const author = {
  name: 'kjjkjjzyayufqza',
  url: 'https://github.com/kjjkjjzyayufqza',
};

/** Everyone who holds the copyright, the author first. */
export const holders = [author, { name: 'descatal', url: 'https://github.com/descatal' }];
export const holderNames = holders.map(({ name }) => name).join(', ');

export const site = {
  name: 'EXVS Modding',
  url: 'https://modding.exvsmod.com',
  years: '2026',
};

/** One credit line in no particular language, with the page it belongs to. */
export function creditLine(path = '') {
  return `© ${site.years} ${holderNames} · ${site.name} · ${site.url}${path}`;
}
