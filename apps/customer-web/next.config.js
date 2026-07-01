//@ts-check

const { composePlugins, withNx } = require('@nx/next');

/**
 * @type {import('@nx/next/plugins/with-nx').WithNxOptions}
 **/
const nextConfig = {
  nx: {
    // Set this to true if you would like to use SVGR
    // See: https://github.com/gregberge/svgr
    svgr: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'files.skillpaddy.com',
      },
    ],
  },
  outputFileTracingExcludes: {
    '*': ['**@swc/core**', '**@esbuild/**', '**@rspack/**', '**@img/**'],
  },
  skipTrailingSlashRedirect: true,
  output: 'standalone',
  compiler: {
    removeConsole: process.env.ENVIRONMENT === 'production',
  },
  turbopack: {},
  experimental: {
    serverActions: {
      allowedOrigins: ['*.execute-api.us-east-1.amazonaws.com'],
    },
  },
};

const plugins = [
  // Add more Next.js plugins to this list if needed.
  withNx,
];

module.exports = composePlugins(...plugins)(nextConfig);
