import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#FAF8F5',
        cream: '#F3EFE6',
        ivory: '#FFFFFF',
        sand: '#E6E1D6',
        ink: '#18181B',
        muted: '#57534E',
        gold: '#B48A4E',
        'gold-dark': '#967038',
        obsidian: '#111111',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 10px 30px -10px rgba(24, 24, 27, 0.06)',
        'editorial-hover': '0 20px 40px -15px rgba(180, 138, 78, 0.14)',
      },
    },
  },
  plugins: [],
};

export default config;
