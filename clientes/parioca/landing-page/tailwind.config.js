/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        para: '#C41E3A',
        rio: '#0077B6',
        dark: '#1A1A1A',
        ice: '#F5F5F5',
      },
      fontFamily: {
        script: ['Pacifico', 'cursive'],
        body: ['Nunito', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
