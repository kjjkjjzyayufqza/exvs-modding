import { createMDX } from 'fumadocs-mdx/next';
import { sealCredit } from './lib/credit-seal.mjs';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  reactStrictMode: true,
  // Static export has no image server. Screenshots ship as WebP files.
  images: { unoptimized: true },
  // The bundled credit guard reads its data from here.
  env: { CREDIT_SEAL: sealCredit(91) },
  // `next dev` would add its own block to our `AGENTS.md`.
  agentRules: false,
  // Two root layouts need `app/global-not-found.tsx` for the 404 page.
  experimental: { globalNotFound: true },
};

export default withMDX(config);
