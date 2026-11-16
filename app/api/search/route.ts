import { createFromSource } from 'fumadocs-core/search/server';
import { source } from '@/lib/source';

export const revalidate = false;

// The default multilingual mode indexes English, Chinese, and Japanese.
export const { staticGET: GET } = createFromSource(source);
