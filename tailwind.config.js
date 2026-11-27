/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#050b1f",
        card: "#0a1230",
        line: "#1b2a5c",
        mut: "#9aa6d1",
        brand: { a: "#14b8ff", b: "#8b5cf6" },
      },
      fontFamily: { sans: ["Poppins", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
