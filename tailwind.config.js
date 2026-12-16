/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: { extend: {
    colors: {
      ink: 'rgb(var(--ink) / <alpha-value>)',
      s1: 'rgb(var(--s1) / <alpha-value>)',
      s2: 'rgb(var(--s2) / <alpha-value>)',
      line: 'rgb(var(--line) / <alpha-value>)',
      bone: 'rgb(var(--bone) / <alpha-value>)',
      ash: 'rgb(var(--ash) / <alpha-value>)',
    },
    fontFamily: { display:['"Bebas Neue"','sans-serif'], mono:['"JetBrains Mono"','monospace'], sans:['Inter','sans-serif'] },
  } },
  plugins: [],
}
