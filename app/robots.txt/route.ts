import { robotsComments } from '@/lib/usage-terms';

export const revalidate = false;

export function GET() {
  return new Response(`${robotsComments()}\n\nUser-agent: *\nAllow: /\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
