/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cinema: {
          bg: "var(--bg-app)",
          card: "var(--bg-card)",
          cardSubtle: "var(--bg-card-subtle)",
          border: "var(--border-subtle)",
          accent: "#f59e0b",
          red: "#ef4444",
          highlight: "#fbbf24",
          muted: "var(--text-muted)",
          text: "var(--text-main)"
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
