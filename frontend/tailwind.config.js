/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef8f8",
          100: "#d9f0ef",
          200: "#b6e0de",
          300: "#88cac7",
          400: "#53adae",
          500: "#2b8f94",
          600: "#206f75",
          700: "#1d5960",
          800: "#1d474d",
          900: "#1c3d42"
        },
        ink: "#11313b",
        coral: "#f97360",
        mist: "#f4fbfa"
      },
      fontFamily: {
        display: ["Poppins", "ui-sans-serif", "system-ui"],
        body: ["Manrope", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        soft: "0 18px 60px rgba(17, 49, 59, 0.12)"
      }
    },
  },
  plugins: [],
};
