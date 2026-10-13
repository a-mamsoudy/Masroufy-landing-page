import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Same values as the app (Masroufy Mobile interface/src/theme/index.ts)
        brand: { DEFAULT: "#0F766E", dark: "#134E4A", soft: "#CCFBF1" },
        coin: { DEFAULT: "#F59E0B", soft: "#FEF3C7", dark: "#B45309" },
        over: { DEFAULT: "#E11D48", soft: "#FFE4E6", ink: "#9F1239" },
        // The sage zone every section sits in
        canvas: "#EEF2E3",
        paper: "#FFFFFF",
        // Text: dark teal for copy, charcoal for secondary lines; buttons and hairlines use black
        ink: { DEFAULT: "#134E4A", 2: "#242423" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Segoe UI", "Helvetica", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      borderRadius: {
        control: "4px",
        card: "16px",
      },
      maxWidth: {
        page: "1296px",
      },
    },
  },
  plugins: [],
};

export default config;
