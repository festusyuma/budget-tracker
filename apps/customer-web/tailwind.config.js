// const { createGlobPatternsForDependencies } = require('@nx/next/tailwind');

// The above utility import will not work if you are using Next.js' --turbo.
// Instead you will have to manually add the dependent paths to be included.
// For example
// ../libs/buttons/**/*.{ts,tsx,js,jsx,html}',                 <--- Adding a shared lib
// !../libs/buttons/**/*.{stories,spec}.{ts,tsx,js,jsx,html}', <--- Skip adding spec/stories files from shared lib

// If you are **not** using `--turbo` you can uncomment both lines 1 & 19.
// A discussion of the issue can be found: https://github.com/nrwl/nx/issues/26510

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './{src,pages,components,app}/**/*.{ts,tsx,js,jsx,html}',
    '!./{src,pages,components,app}/**/*.{stories,spec}.{ts,tsx,js,jsx,html}',
    //     ...createGlobPatternsForDependencies(__dirname)
  ],
  theme: {
    screens: {
      sm: '640px',
      md: '835px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
      '3xl': '2000px',
      '4xl': '2500px',
    },
    extend: {
      fontFamily: {
        firma: 'BR Firma, sans-serif',
        inter: 'Inter, sans-serif',
      },
      backgroundImage: {
        homeBg:
          'url("https://files.skillpaddy.com/public/image/nestlebg2-1741357940060.png")',
      },
      colors: {
        primary: '#00B3E3',
        secondary: '#FB671A',
        black: '#0D0D0D',
        button: '#002081',
        grey: '#ccc',
        grey2: '#666',
        grey3: '#F2F2F2',
        border: '#F0F0F0',
      },
    },
  },
  plugins: [],
};
