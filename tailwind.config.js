/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        // existing slide
        slide: {
          "0%": { transform: "translateX(0)" },
          "45%": { transform: "translateX(-100%)" },
          "50%": { transform: "translateX(-100%)" },
          "95%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(0)" },
        },
        //crossfade for hero photos
        crossfade: {
          "0%":   { opacity: "1" },
          "40%":  { opacity: "1" },
          "50%":  { opacity: "0" },
          "90%":  { opacity: "0" },
          "100%": { opacity: "1" },
        },
        // subtle background blob movement
        pulse: { "0%,100%": { opacity: "0.4" }, "50%": { opacity: "0.7" } },
      },
      animation: {
        "slide-x": "slide 14s infinite ease-in-out",
        "fade-swap": "crossfade 7s infinite ease-in-out",
        "pulse-soft": "pulse 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
