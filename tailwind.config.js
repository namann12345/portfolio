/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'blob': 'float 10s infinite alternate',
      },
      colors: {
        'primary-blue': '#2563eb',
        'primary-purple': '#9333ea',
        'primary-cyan': '#0891b2',
        'primary-teal': '#0d9488',
      }
    },
  },
  plugins: [],
}
