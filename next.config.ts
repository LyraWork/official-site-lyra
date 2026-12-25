import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true, dangerouslyAllowSVG: true },
};

export default nextConfig;
