/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        academic: {
          background: '#fdf7ff',
          ivory: '#ffffff',
          blush: '#fdd0ea',
          pastel: '#fff8e6',
          rose: '#f8d9e8',
          'deep-rose': '#765469',
          ink: '#1d192d',
          muted: '#4b4738',
          border: '#cdc6b3',
          card: '#fffdf8',
          sidebar: '#322d43',
          'sidebar-border': '#e5bad3',
          navy: '#322d43',
          'hero-blue': '#5c3d51',
          blue: '#8f7bab',
          cyan: '#f7f1ff',
          'blue-light': '#e7defb',
          warning: '#6e5e0d',
          yellow: '#fde68a',
          lavender: '#e7defb',
          magenta: '#79576c',
          milk: '#69675b',
          cream: '#fdf7ff',
          'cream-low': '#f7f1ff',
          'cream-high': '#f2ebff',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'ui-serif', 'serif'],
      },
      boxShadow: {
        soft: '0 18px 50px rgba(118, 84, 105, 0.08)',
        glass: '0 32px 90px rgba(118, 84, 105, 0.13)',
      },
    },
  },
  plugins: [],
};
