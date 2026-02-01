import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        "red-glow": "#ff3b3b",
        "green-glow": "#1ee88b",
        "deep-night": "#0a0a0f",
        "ink": "#10101a"
      },
      boxShadow: {
        "glow-red": "0 0 30px rgba(255, 59, 59, 0.35)",
        "glow-green": "0 0 30px rgba(30, 232, 139, 0.35)"
      },
      fontFamily: {
        display: ["'Space Grotesk'", "ui-sans-serif"],
        body: ["'Newsreader'", "ui-serif"]
      },
      backgroundImage: {
        "hero-grid": "radial-gradient(circle at 20% 20%, rgba(255,59,59,0.25), transparent 40%), radial-gradient(circle at 80% 30%, rgba(30,232,139,0.2), transparent 45%), radial-gradient(circle at 50% 80%, rgba(255,255,255,0.05), transparent 50%)"
      }
    }
  },
  plugins: []
};

export default config;
