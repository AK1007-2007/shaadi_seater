/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors {
        bg: '#0a0a0f',
        card: '#1a1a24',
        border: '#2a2a3a',
        accent: '#d4a853',
        muted: '#6b6b80',
        foreground: '#f5f0e8',
        warm: '#ff6b35',
        cool: '#4a90e2',
        success: '#27ae60',
        danger: '#e74c3c',
      },
      fontFamily {
        display: ['Inter', 'sans-serif'],
        body: ['"Roboto"', 'sans-serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}