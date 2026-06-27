/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0D2B4E',
          light: '#1A4A7A',
          dark: '#07182C',
          muted: '#E8EDF4',
        },
        gold: {
          DEFAULT: '#C9A84C',
          light: '#F5EDD9',
          dark: '#A88533',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'dot-pattern': 'radial-gradient(circle, rgba(201,168,76,0.15) 1px, transparent 1px)',
      },
      backgroundSize: {
        'dot-lg': '40px 40px',
      },
    },
  },
  plugins: [],
};
