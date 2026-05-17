/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./public/**/*.html",
  ],
  theme: {
    extend: {
      colors: {
        ios: {
          blue: '#007aff',
          'blue-dark': '#0051d5',
          'blue-light': '#5ac8fa',
          orange: '#ff9500',
          red: '#ff3b30',
          green: '#34c759',
        },
        gray: {
          50: '#f9fafb',
          100: '#f3f4f6',
          150: '#f2f2f7',
        },
      },
      spacing: {
        'safe-top': 'env(safe-area-inset-top)',
        'safe-bottom': 'env(safe-area-inset-bottom)',
        'safe-left': 'env(safe-area-inset-left)',
        'safe-right': 'env(safe-area-inset-right)',
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0, 0, 0, 0.1)',
        'card': '0 2px 8px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 8px 16px rgba(0, 0, 0, 0.1)',
      },
      animation: {
        'pulse-subtle': 'pulse-subtle 2s ease-in-out infinite',
        'scale-bounce': 'scale-bounce 1s ease-in-out infinite',
        'slide-up': 'slide-up 0.6s ease-out',
      },
    },
  },
  plugins: [],
};