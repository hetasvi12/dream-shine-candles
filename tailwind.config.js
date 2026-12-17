/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF6EF",
        cream: "#F4EDE1",
        beige: "#E5D5C0",
        sand: "#D9C6AC",
        caramel: "#BC8B5E",
        "caramel-dark": "#A5764C",
        brown: "#654735",
        charcoal: "#292725",
        espresso: "#302117",
        gold: "#C0A25D",
      },
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        body: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 14px 44px -20px rgba(101, 71, 53, 0.28)",
        lift: "0 22px 60px -24px rgba(48, 33, 23, 0.35)",
      },
      maxWidth: {
        "8xl": "90rem",
      },
    },
  },
  plugins: [],
};
