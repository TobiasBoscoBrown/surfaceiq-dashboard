/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#7c6cff',
          soft: '#a99bff',
          dim: '#5b4fd6',
        },
        ink: {
          950: '#08080c',
          900: '#0c0c12',
          850: '#101018',
          800: '#15151f',
          700: '#1c1c29',
          600: '#262636',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        xl: '0.9rem',
        '2xl': '1.1rem',
      },
    },
  },
  plugins: [],
}
