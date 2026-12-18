/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#1C4130',
          deep: '#132D21',
          soft: '#285943',
          tint: '#EBF2EE',
        },
        cream: {
          DEFAULT: '#F7F3EA',
          warm: '#EFE6D5',
          card: '#FFFFFF',
        },
        bronze: {
          DEFAULT: '#9A7236',
          light: '#C8A260',
          tint: '#F8F2E6',
        },
        ink: {
          DEFAULT: '#1C211D',
          muted: '#4E564F',
          soft: '#6E766F',
        },
        veg: '#2E7D4F',
        nonveg: '#A8372F',
        chili: '#C02820',
      },
      fontFamily: {
        headline: ['"Bricolage Grotesque"', 'sans-serif'],
        body: ['Manrope', '"Noto Sans Gujarati"', 'sans-serif'],
        label: ['Manrope', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.75rem',
        lg: '1rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        full: '9999px',
      },
    },
  },
  plugins: [],
};
