/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        base: {
          bg: '#0f1115',
          card: '#151823',
          border: '#242836',
          text: '#e5e7eb',
          mute: '#9ca3af'
        }
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Ubuntu', 'Cantarell', 'Noto Sans', 'Helvetica Neue', 'Arial'
        ]
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,0.15)'
      },
      borderRadius: {
        '2xl': '1rem'
      }
    },
  },
  plugins: [],
}