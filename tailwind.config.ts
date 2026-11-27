import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Global color tokens powered by CSS variables in globals.css
        // Change any variable in globals.css to re-theme the entire application instantly
        alabaster: 'rgb(var(--color-alabaster) / <alpha-value>)',
        cream: 'rgb(var(--color-cream) / <alpha-value>)',
        ivory: 'rgb(var(--color-ivory) / <alpha-value>)',
        sand: 'rgb(var(--color-sand) / <alpha-value>)',
        ink: 'rgb(var(--color-ink) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        gold: 'rgb(var(--color-gold-rgb) / <alpha-value>)',
        'gold-dark': 'rgb(var(--color-gold-dark-rgb) / <alpha-value>)',
        obsidian: 'rgb(var(--color-obsidian) / <alpha-value>)',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 10px 30px -10px rgba(var(--shadow-color), 0.08)',
        'editorial-hover': '0 20px 40px -15px rgba(var(--color-gold-rgb), 0.22)',
      },
    },
  },
  plugins: [],
};

export default config;
