/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#0D6EFD',
        'primary-hover': '#0B5ED7',
        'chart-teal': '#14b8a6',
        'chart-blue': '#3b82f6',
        'chart-light-purple': '#a855f7',
        'chart-dark-purple': '#7e22ce',
      }
    },
  },
  plugins: [],
};
