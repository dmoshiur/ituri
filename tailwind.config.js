/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html','./src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { ink:'#0a0a09', coal:'#121210', paper:'#f2ecdf', cream:'#e8e0cd', ember:'#ff5a26', smoke:'#8f8a7d', line:'rgba(242,236,223,.14)' },
    fontFamily: { serif:['Fraunces','Georgia','serif'], sans:['"Space Grotesk"','Inter','system-ui','sans-serif'] },
    letterSpacing: { mega:'.35em' }
  }},
  plugins: []
}
