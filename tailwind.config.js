/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      animation: {
        marquee: 'marquee 22s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      colors: {
        // Shaana Designer Boutique palette: #FF4F9A #C2185B #0B0508 #FFFFFF #FFF0F6 #F7A8C8
        // NOTE: names kept (purple/gold) so existing classes keep working.
        // "purple" is now the deep pink and "gold" is now the bright logo pink.
        brand: {
          // New names (use these going forward)
          purple: '#C2185B',       // primary brand color (headings, prices, links)
          purpledark: '#9C1250',   // darker deep pink, for hovers
          gold: '#FF4F9A',         // buttons and accents (logo pink)
          golddark: '#F03A88',     // darker pink, for button hovers
          ivory: '#FFFFFF',        // page background
          lavender: '#F7A8C8',     // borders, soft fills (soft pink)
          ink: '#0B0508',          // text, dark sections

          // Legacy names: kept so existing classes like bg-brand-magenta keep working.
          // They now resolve to the new palette.
          teal: '#C2185B',         // was teal primary -> deep pink
          tealdark: '#9C1250',     // was dark teal hover -> darker deep pink
          cream: '#FFFFFF',        // was cream background -> white
          sand: '#F7A8C8',         // was sand borders -> soft pink
          magenta: '#C2185B',      // primary -> deep pink
          rose: '#D81B7A',         // lighter deep pink hover
          pink: '#FF4F9A',         // accent -> logo pink
          green: '#E0609A',        // mid pink highlight
          deepgreen: '#C2185B'     // -> deep pink
        }
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)']
      },
      boxShadow: {
        soft: '0 8px 30px -8px rgba(194,24,91,0.18)'
      },
      borderRadius: {
        xl2: '1.25rem'
      }
    }
  },
  plugins: []
};