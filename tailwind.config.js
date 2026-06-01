/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // ── Cream Backgrounds ─────────────────────────
          cream:      '#FAF8F4',   // Primary background — warm ivory
          'cream-alt':'#F3EFE7',   // Alternate section — slightly deeper cream
          sand:       '#E8E0D0',   // Borders, dividers, card edges
          linen:      '#EDE8DE',   // Subtle card surfaces / glass panels
          // ── Text Hierarchy ────────────────────────────
          espresso:   '#1C1412',   // Primary headings — near-black warm
          walnut:     '#3D2B1F',   // Secondary text — rich brown-charcoal
          mocha:      '#6B5344',   // Muted body copy / captions
          ash:        '#A89888',   // Placeholder / hint text
          // ── Accent — Warm Amber Gold ──────────────────
          accent:     '#B45309',   // Primary CTA, links, highlights
          accentHover:'#92400E',   // Hover state
          accentLight:'#FEF3C7',   // Very light tint for badges
          accentGlow: '#D97706',   // Glow / gradient endpoint
          // ── Dark Sections (footer, case studies) ──────
          dark:       '#1C1412',   // Deep warm dark for footer
          darker:     '#2D1F16',   // Secondary dark
        }
      },
      fontFamily: {
        sans:  ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'cream-grain': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-in':  'fadeIn 1s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'shimmer':  'shimmer 3s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%':   { boxShadow: '0 0 20px rgba(180, 83, 9, 0.10)' },
          '100%': { boxShadow: '0 0 40px rgba(180, 83, 9, 0.28)' },
        },
      },
    },
  },
  plugins: [],
}
