import { llms, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { defineDocs } from 'fumadocs-mdx/macro';
import { i18n } from './i18n';
import { docsRoute } from './shared';
import { fileFooter, fileHeader, withMarkdownNotices } from './usage-terms';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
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
    withMarkdownNotices(`# ${page.data.title} (${page.url})\n\n${await page.data.getText('processed')}`, page.locale ?? 'en', page.url),
  // Link to the files under `/llms.mdx`.
  renderUrl: (item) => (/^\/.*\.(md|txt)$/.test(item.url) ? `/llms.mdx${item.url}` : item.url),
});

/** Serves a `llms` file. Whole-site text files get the credit and the terms notice at both ends; pages carry their own. */
export async function serveDocsFile(path: string): Promise<Response | undefined> {
  const res = await docsLlms.serve(path);
  if (!res || path.endsWith('.md')) return res;
  return new Response(`${fileHeader()}\n\n${await res.text()}\n\n${fileFooter()}\n`, { headers: res.headers });
}
