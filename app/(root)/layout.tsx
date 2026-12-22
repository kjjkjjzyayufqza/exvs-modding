import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { CreditScripts, SiteFooter } from '@/components/author-credit';
import { creditMetadata } from '@/lib/usage-terms';

export const metadata: Metadata = creditMetadata('/');

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CreditScripts />
        {children}
        <SiteFooter lang="en" />
      </body>
    </html>
  );
}
