import { llms, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { applyMdxPreset } from 'fumadocs-mdx/config';
import { defineDocs } from 'fumadocs-mdx/macro';
import { categories, games, levels, loginPattern } from './community.mjs';
import { remarkContentGuard } from './content-guard';
import { i18n } from './i18n';
import { docsRoute } from './shared';
import { fileFooter, fileHeader, withMarkdownNotices } from './usage-terms';

const text = pageSchema.shape.title;
const oneOf = (allowed: readonly string[]) =>
  text.refine((value) => allowed.includes(value), `Use one of: ${allowed.join(', ')}`);

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema.extend({
      category: oneOf(categories).optional(),
      games: oneOf(games).array().optional(),
      level: oneOf(levels).optional(),
      // GitHub names of the people who wrote the page.
      authors: text.regex(loginPattern).array().optional(),
    }),
    // The guard goes first, so it sees the page before other plugins change it.
    mdxOptions: applyMdxPreset({ remarkPlugins: (plugins) => [remarkContentGuard, ...plugins] }),
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

// See https://fumadocs.dev/docs/headless/source-api
export const source = loader({
  baseUrl: docsRoute,
  source: docs.toFumadocsSource(),
  i18n,
  plugins: [lucideIconsPlugin()],
});

export const docsLlms = llms(source, {
  renderPage: async (page) =>
    withMarkdownNotices(`# ${page.data.title} (${page.url})\n\n${await page.data.getText('processed')}`, page.locale ?? 'en', page.url, page.data.authors),
  // Link to the files under `/llms.mdx`.
  renderUrl: (item) => (/^\/.*\.(md|txt)$/.test(item.url) ? `/llms.mdx${item.url}` : item.url),
});

/** Serves a `llms` file. Whole-site text files get the credit and the terms notice at both ends; pages carry their own. */
export async function serveDocsFile(path: string): Promise<Response | undefined> {
  const res = await docsLlms.serve(path);
  if (!res || path.endsWith('.md')) return res;
  return new Response(`${fileHeader()}\n\n${await res.text()}\n\n${fileFooter()}\n`, { headers: res.headers });
}
