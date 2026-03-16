/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-cormorant)', 'Georgia', 'serif'],
        body: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      colors: {
        ivory: {
          50: '#FDFBF7',
          100: '#FAF6ED',
          200: '#F5EDDB',
          300: '#EFE3C9',
        },
        blush: {
          400: '#E8A598',
          500: '#D4796A',
          600: '#C05A4B',
        },
        sage: {
          400: '#9CAF88',
          500: '#7D9366',
          600: '#5E7048',
        },
        gold: {
          300: '#E8D5A3',
          400: '#D4B96A',
          500: '#B8943A',
        },
        dark: {
          900: '#1A1614',
          800: '#2C2420',
          700: '#3E342E',
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
