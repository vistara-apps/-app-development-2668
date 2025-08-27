/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220 80% 50%)',
        accent: 'hsl(180 80% 50%)',
        bg: 'hsl(220 15% 10%)',
        surface: 'hsl(220 15% 15%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0 0% 0% / 0.2)',
      },
      maxWidth: {
        'container': '32rem',
      },
    },
  },
  plugins: [],
}