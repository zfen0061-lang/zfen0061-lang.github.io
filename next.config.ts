import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'export',
  outputFileTracingRoot: process.cwd(),
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: { workerThreads: true, cpus: 2, globalNotFound: true },
};
export default config;
