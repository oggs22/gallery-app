/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'topbar': '#0C364F',
        primary: {
          500: '#00639E',
          600: '#005F8E',
          button: '#1876D0',
          'button-hover': '#1565C0'
        },
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
        'btn': '4px',
      },
      boxShadow: {
        'btn': '0px 1px 2px 0px rgba(0, 0, 0, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}