import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#EF4444',
        dark: '#0f172a',
      },
    },
  },
  plugins: [],
} satisfies Config;
