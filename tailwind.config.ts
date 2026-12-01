import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Directory theme: slate blue + yellow, orange #ffa51f accents.
        ink: '#0f172a',
        card: '#ffffff',
        card2: '#eef3f8',
        sun: { DEFAULT: '#facc15', dark: '#eab308' },
        accent: { DEFAULT: '#ffa51f', dark: '#f59e0b' },
        brand: { DEFAULT: '#1e3a5f', light: '#facc15', dark: '#16293f' },
        navy: { DEFAULT: '#1e3a5f', light: '#274b73', deep: '#16293f' },
        electric: { DEFAULT: '#1e3a5f', light: '#facc15', dark: '#16293f' },
      },
      fontFamily: {
        display: ['Sora', 'Public Sans', 'system-ui', 'sans-serif'],
        body: ['Public Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
