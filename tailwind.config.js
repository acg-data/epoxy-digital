/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          950: '#000000',
          900: '#002868',
          800: '#0033A0',
          700: '#0040C8',
          600: '#C8102E',
          500: '#E31C28',
          400: '#FF5757',
          100: '#F5F5F5',
          50: '#FFFFFF',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-glow': "conic-gradient(from 180deg at 50% 50%, #FFFFFF 0deg, #E8F4F8 180deg, #FFFFFF 360deg)",
        'promo-gradient': "linear-gradient(135deg, #002868 0%, #C8102E 100%)",
      }
    },
  },
  plugins: [],
};
