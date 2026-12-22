import { createFromSource } from 'fumadocs-core/search/server';
import { source } from '@/lib/source';
import { creditLine } from '@/lib/author.mjs';
import { noticeLines } from '@/lib/usage-terms';

export const revalidate = false;

// The default multilingual mode indexes English, Chinese, and Japanese.
const server = createFromSource(source);

// The credit and the terms notice come first in the exported index. The search client ignores the extra keys.
export async function GET() {
  const index = (await server.export()) as object;
  return Response.json({
    copyright: [creditLine(), ...noticeLines('credit')],
    usageTerms: [...noticeLines('lead'), ...noticeLines('ai')],
    ...index,
  });
}
