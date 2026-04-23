/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Primary - Deep Navy
        dark:     '#060d14',
        'dark-2': '#0b1824',
        'dark-3': '#122030',
        'dark-4': '#1a2d40',
        // Accent - Vivid Orange
        orange:   '#ff4500',
        'orange-h':'#ff6a30',
        'orange-d':'#e03800',
        // Text
        'txt-1':  '#ffffff',
        'txt-2':  'rgba(255,255,255,0.65)',
        'txt-3':  'rgba(255,255,255,0.35)',
        // Borders
        'brd-1':  'rgba(255,69,0,0.2)',
        'brd-2':  'rgba(255,255,255,0.07)',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        cinzel:  ['"Cinzel Decorative"', 'serif'],
        ar:      ['"Cairo"', 'sans-serif'],
        body:    ['"Cairo"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
