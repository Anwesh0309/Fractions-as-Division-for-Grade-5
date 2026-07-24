/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bgStart: "#1a1130",
          bgEnd: "#2b1a4a",
          goldStart: "#f5a623",
          goldEnd: "#ffcf4d",
          pink: "#ec4899",
          purpleDark: "#150b28",
          purpleCard: "rgba(45, 27, 78, 0.75)",
          purpleBorder: "rgba(255, 255, 255, 0.12)",
          accentCyan: "#38bdf8",
          accentEmerald: "#22c55e",
          accentAmber: "#f59e0b",
          accentRose: "#f43f5e"
        }
      },
      fontFamily: {
        sans: ['Fredoka', 'Nunito', 'Baloo 2', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-gold': '0 0 25px rgba(245, 166, 35, 0.45)',
        'glow-pink': '0 0 25px rgba(236, 72, 153, 0.45)',
        'glow-purple': '0 0 30px rgba(139, 92, 246, 0.3)',
      }
    },
  },
  plugins: [],
}
