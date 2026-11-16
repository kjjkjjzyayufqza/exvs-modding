import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  reactStrictMode: true,
  // Static export has no image server. Screenshots ship as WebP files.
  images: { unoptimized: true },
};

export default withMDX(config);
