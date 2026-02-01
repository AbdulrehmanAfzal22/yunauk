import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["var(--font-poppins)", "Poppins", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#00031C",
          50: "#00061f",
          100: "#000923",
          200: "#000c27",
          300: "#000f2b",
          400: "#00122f",
          500: "#00031C",
          600: "#000218",
          700: "#000214",
          800: "#000110",
          900: "#00000c",
        },
        secondary: {
          DEFAULT: "#8C5FFF",
          hover: "#8C5FFF",
        },
      },
      animation: {
        "slide-up-light": "slide-up-light 1.2s ease-out forwards",
      },
      keyframes: {
        "slide-up-light": {
          "0%": {
            opacity: "0",
            transform: "translateY(60px)",
            filter: "brightness(0.5)",
          },
          "50%": {
            filter: "brightness(1.2)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
            filter: "brightness(1)",
          },
        },
      },
    },
  },
  plugins: [],
};
export default config;
