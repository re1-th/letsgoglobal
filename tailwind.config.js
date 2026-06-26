/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy:    '#040e2a',   // deepest bg
          deep:    '#071535',   // dark sections
          blue:    '#1a3fa3',   // mid blue
          royal:   '#2355cc',   // interactive
          sky:     '#38bdf8',   // cyan accent (replaces lime)
          glow:    '#7dd3fc',   // light glow
          light:   '#e0f2fe',   // tinted bg sections
          mist:    '#f0f8ff',   // near-white bg
        }
      },
      fontFamily: {
        heading: ['"Bebas Neue"', 'sans-serif'],
        body:    ['"DM Sans"', 'sans-serif'],
        mono:    ['"Space Mono"', 'monospace'],
      },
      animation: {
        'beam-pulse': 'beamPulse 6s ease-in-out infinite',
        'marquee':    'marquee 30s linear infinite',
      },
      keyframes: {
        beamPulse: {
          '0%, 100%': { opacity: '0.85' },
          '50%':      { opacity: '1' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
