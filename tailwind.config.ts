import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand blue (Elementor kit globals)
        brand: {
          DEFAULT: "#0EA5E9",
          dark: "#0796D6",
          deep: "#0369A1",
          soft: "#EFFAFF",
        },
        // Text / headings
        ink: "#2F2F2F",
        slate2: "#334155",
        slate3: "#45566D",
        muted: "#7A7A7A",
        muted2: "#8191A8",
        // Surfaces
        surface: {
          gray: "#FAFAFA",
          gray2: "#F3F3F3",
          line: "#EEEEEE",
        },
        // Dark bands / footer
        navy: {
          DEFAULT: "#1E2A3A",
          800: "#22303F",
          700: "#2A394A",
          card: "#27374A",
        },
      },
      fontFamily: {
        sans: ["var(--font-arsenal)", "var(--font-roboto)", "system-ui", "sans-serif"],
        heading: ["var(--font-arsenal)", "var(--font-roboto)", "sans-serif"],
        slab: ["var(--font-arsenal)", "var(--font-roboto)", "serif"],
      },
      maxWidth: {
        container: "1200px",
      },
      boxShadow: {
        card: "0 10px 40px -12px rgba(15, 41, 66, 0.12)",
        soft: "0 8px 30px rgba(15, 41, 66, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
