/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  darkMode: "media", // follows prefers-color-scheme, no toggle needed
  theme: {
    extend: {
      fontFamily: {
        display: ['"Inknut Antiqua"', "Georgia", "serif"],
        fancy: ['"Italiana"', "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
