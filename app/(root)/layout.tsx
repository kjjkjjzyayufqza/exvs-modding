import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { appName } from '@/lib/shared';
import { termsJsonLd, usageMetadata } from '@/lib/usage-terms';

export const metadata: Metadata = { other: usageMetadata() };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: termsJsonLd(appName) }} />
        {children}
      </body>
    </html>
  );
}
