/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#080808",
          card: "#121212",
          blue: "#82A0FF",
          lime: "#E6FAB9",
          pink: "#F0BEFA",
          orange: "#FF5C00",
          maroon: "#8B0000",
        }
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        epilogue: ['Epilogue', 'sans-serif'],
        serif: ['Lora', 'serif'],
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
        'spin-slow': 'spin 12s linear infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        }
      }
    },
  },
  plugins: [],
}
