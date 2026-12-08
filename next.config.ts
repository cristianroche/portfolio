import type { NextConfig } from 'next';
import createMDX from '@next/mdx';

const config: NextConfig = {
  output: 'standalone',
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
};

export default createMDX()(config);
