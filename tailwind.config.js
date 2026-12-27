/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#0A0A0F",
        cyan: "#00F0FF",
        electric: "#7B2CBF",
      },
    },
  },
  plugins: [],
};
