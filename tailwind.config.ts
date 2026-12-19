/** @type {import('tailwindcss').Config} */
module.exports = {
  important: true,
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      colors: {
        brand: {
          DEFAULT: "#384842",
          dark: "#1E2822",
        },
        accent: {
          DEFAULT: "#E1AE5D",
          dark: "#9b793b",
        },
        surface: {
          DEFAULT: "#ece7db",
          light: "#faf9f5",
        },
        muted: {
          DEFAULT: "#777970",
          placeholder: "#a3a39b",
        },
        line: {
          DEFAULT: "#d5d3c9",
          light: "#e5e2d8",
        },
        danger: {
          DEFAULT: "#d92d20",
          dark: "#b42318",
          light: "#fdecea",
        },
        success: {
          DEFAULT: "#1f7a4d",
          dark: "#176039",
          light: "#e8f5ee",
        },
        warning: {
          DEFAULT: "#b7791f",
          dark: "#8a5a14",
          light: "#fdf3dc",
        },
        background: {
          DEFAULT: "#F3EDE1",
        },
      },
    },
  },
};
