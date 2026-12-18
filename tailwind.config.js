/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0B0B0C',
        surface: '#141416',
        border: '#242428',
        ink: '#F4F4F2',
        muted: '#9E9EA4',
        accent: '#FFFFFF',
        hover: '#D4D4D8',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 20px 80px rgba(0,0,0,0.45)',
      },
    },
  },
  plugins: [],
}
