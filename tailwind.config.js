/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.{js,jsx,ts,tsx}',
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Luxury Dark — Deep Maroon + Gold palette
        brand: {
          maroon:    '#2D0A0A',   // deep background
          maroon2:   '#4A1010',   // card background
          maroon3:   '#6B1A1A',   // elevated card
          gold:      '#D4AF37',   // primary accent
          gold2:     '#F5D675',   // light gold
          gold3:     '#B8960C',   // dark gold
          cream:     '#FFF8E7',   // text on dark
          muted:     '#9B7B5B',   // muted text
          surface:   '#1a0808',   // darkest BG
        },
      },
      fontFamily: {
        serif:  ['Georgia', 'serif'],
        sans:   ['System', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
