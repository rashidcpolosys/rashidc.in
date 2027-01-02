const themeColor = (name) => `rgb(var(--color-${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: themeColor("background"),
        card: themeColor("card"),
        foreground: themeColor("foreground"),
        muted: themeColor("muted"),
        accent: themeColor("accent"),
        "on-accent": themeColor("on-accent"),
        warning: themeColor("warning"),
      },
    },
  },
  plugins: [],
};
