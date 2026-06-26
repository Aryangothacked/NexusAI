import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
      },
      colors: {
        'bg-primary':   '#172B36',
        'bg-secondary': '#114C5A',
        'accent':       '#FFC801',
        'accent-2':     '#FF9932',
        'text-primary': '#F1F6F4',
        'text-muted':   '#D9E8E2',
      },
    },
  },
  plugins: [],
};

export default config;
