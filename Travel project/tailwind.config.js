/** @type {import('tailwindcss').Config} */
module.exports = {
  "darkMode": "class",
  "content": [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  "theme": {
    "extend": {
      "colors": {
        "ink": "#070A16",
        "canvas": "#070A16",
        "surface": "#0B1026",
        "surface2": "#0E1633",
        "text": "#EAF0FF",
        "muted": "#A8B3D6",
        "border": "#223064",
        "primary": "#06B6D4",
        "primaryHover": "#0891B2",
        "accent": "#EC4899",
        "accent2": "#A78BFA",
        "good": "#22C55E",
        "warn": "#F59E0B"
      },
      "fontFamily": {
        "libre-bodoni": [
          "Libre Bodoni",
          "sans-serif"
        ],
        "heading": [
          "Libre Bodoni",
          "serif"
        ],
        "body": [
          "Public Sans",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "Apple Color Emoji",
          "Segoe UI Emoji"
        ]
      }
    }
  },
  "plugins": []
};
