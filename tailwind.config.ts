import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FF4FA3",
        secondary: "#FF7BC3",
        pinkSoft: "#FFE8F4",
        blue: "#A8D8FF",
        blueSoft: "#EDF8FF",
        ink: "#1A1A1A"
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "sans-serif"],
        display: ["var(--font-space-grotesk)", "sans-serif"]
      },
      boxShadow: {
        glow: "0 22px 80px rgba(255, 79, 163, 0.22)",
        blueGlow: "0 20px 70px rgba(168, 216, 255, 0.55)"
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem"
      }
    }
  },
  plugins: []
};

export default config;
