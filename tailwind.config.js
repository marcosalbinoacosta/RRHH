/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        sketch: ['"Architects Daughter"', '"Caveat"', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
      },
      colors: {
        brand: {
          50: '#FAF4FC',
          100: '#F0E1F6',
          200: '#DDBDE9',
          300: '#C495D6',
          400: '#A05FB8',
          500: '#82399F',
          600: '#6B2585',
          700: '#571E6C',
          800: '#441855',
          900: '#2E0F3A',
        },
        gold: {
          300: '#E5CB91',
          400: '#D4B477',
          500: '#C9A961',
          600: '#A58841',
          700: '#7C6630',
        },
      },
      boxShadow: {
        soft: '0 1px 2px rgba(15,23,42,.04), 0 2px 8px rgba(15,23,42,.04)',
        card: '0 1px 2px rgba(15,23,42,.04), 0 4px 16px rgba(15,23,42,.06)',
        lift: '0 4px 6px rgba(15,23,42,.04), 0 12px 32px rgba(15,23,42,.08)',
      },
    },
  },
  plugins: [],
};
