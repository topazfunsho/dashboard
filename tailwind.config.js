export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
        colors: {
        primary: "#2563eb",
        secondary: "#0f172a",
        accent: "#22c55e",
      },
      fontFamily: {
        sans: ["Inter", "system-ui"],
        roboto: "roboto",
      },
    },
  },
  plugins: [],
}