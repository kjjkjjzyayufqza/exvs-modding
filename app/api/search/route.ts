import { createFromSource } from 'fumadocs-core/search/server';
import { source } from '@/lib/source';
import { noticeLines } from '@/lib/usage-terms';

export const revalidate = false;

// The default multilingual mode indexes English, Chinese, and Japanese.
const server = createFromSource(source);

// The terms notice comes first in the exported index. The search client ignores the extra key.
export async function GET() {
  const index = (await server.export()) as object;
  return Response.json({ usageTerms: [...noticeLines('lead'), ...noticeLines('ai')], ...index });
}
