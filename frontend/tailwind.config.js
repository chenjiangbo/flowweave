/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#243352',
        foreground: '#edf1f5',
        surface: 'rgba(7, 18, 33, 0.55)',
        brand: {
          highlight: '#ffce54',
          'highlight-strong': '#ffb02e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Helvetica Neue', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
