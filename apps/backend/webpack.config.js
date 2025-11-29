const { NxAppWebpackPlugin } = require('@nx/webpack/app-plugin');
const { join } = require('path');

const out = process.env.BUILD_OUT ?? 'dist/app';
const main = process.env.BUILD_MAIN ?? './src/main.ts';

module.exports = {
  output: {
    path: join(__dirname, out),
  },
  plugins: [
    new NxAppWebpackPlugin({
      target: 'node',
      compiler: 'tsc',
      main,
      tsConfig: './tsconfig.app.json',
      optimization: false,
      outputHashing: 'none',
      sourceMap: true,
      generatePackageJson: true,
      assets: [
        {
          input: 'apps/backend/src/assets',
          glob: '**/*',
          output: './',
        },
      ],
    }),
  ],
};
