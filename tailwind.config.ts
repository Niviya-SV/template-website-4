import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        espresso: "#211711",
        cream: "#F5EFE5",
        gold: "#B99A65",
        beige: "#D9C8AF",
        charcoal: "#17120F",
        ivory: "#FFF9F0",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Manrope Variable"', "system-ui", "sans-serif"],
      },
      letterSpacing: { wider2: "0.18em" },
    },
  },
  plugins: [],
};
export default config;
