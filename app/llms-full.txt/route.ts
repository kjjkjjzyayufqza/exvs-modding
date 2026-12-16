import { serveDocsFile } from '@/lib/source';

export const revalidate = false;

export async function GET() {
  return (await serveDocsFile('/llms-full.txt'))!;
}
