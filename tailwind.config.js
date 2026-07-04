/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#6366f1",
          50: "#eef2ff",
          100: "#e0e7ff",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          900: "#312e81",
        },
        secondary: { DEFAULT: "#0a0a0f", 800: "#111118", 900: "#0a0a0f" },
        surface: { DEFAULT: "#0a0a0f", 50: "#111118", 100: "#16161f", 200: "#1c1c28" },
        accent: { DEFAULT: "#a78bfa", 400: "#c4b5fd", 600: "#7c3aed" },
        violet: {
          300: "#c4b5fd",
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
          700: "#6d28d9",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease forwards",
        "slide-up": "slideUp 0.6s ease forwards",
        "float": "float 4s ease-in-out infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
        "spin-slow": "spin 10s linear infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: 0 }, "100%": { opacity: 1 } },
        slideUp: { "0%": { opacity: 0, transform: "translateY(30px)" }, "100%": { opacity: 1, transform: "translateY(0)" } },
        float: { "0%,100%": { transform: "translateY(0px)" }, "50%": { transform: "translateY(-14px)" } },
        glow: { "0%": { boxShadow: "0 0 20px rgba(139,92,246,0.3)" }, "100%": { boxShadow: "0 0 40px rgba(139,92,246,0.6)" } },
      },
      backgroundImage: {
        "hero-radial": "radial-gradient(ellipse 100% 70% at 60% -10%, rgba(99,102,241,0.18), transparent 60%)",
        "cta-gradient": "linear-gradient(135deg, #6366f1 0%, #7c3aed 50%, #4f46e5 100%)",
      },
    },
  },
  plugins: [],
}
