import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}', './lib/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF9F5',
        primary: '#4A78FF',
        ink: '#1F2937',
        accent: '#FFD166',
        success: '#8DD3A7',
        error: '#E76F6F',
      },
      boxShadow: {
        luxe: '0 20px 45px -20px rgba(74, 120, 255, 0.35)',
      },
    },
  },
  plugins: [],
} satisfies Config;
