/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // dark surfaces — warm espresso
        navy: '#2c2419',          // headings on light + dark-gradient end
        'navy-deep': '#1b1610',   // near-black warm brown (hero background)
        // primary accent — terracotta / clay
        indigo: { brand: '#b05c38', soft: '#d99873', deep: '#4a2f20' },
        // secondary accents — all warm, no green
        gold: '#c99a3f',          // muted ochre
        sky: '#bb6f5a',           // dusty clay rose
        ink: '#2c2620',
        muted: '#7a7065',
        line: '#e7e0d4',
        cream: '#f5f1ea',         // warm light section background
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 14px rgba(16,24,40,0.06)',
        lift: '0 14px 34px rgba(16,24,40,0.12)',
      },
      maxWidth: { content: '1140px' },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        'float-slow': {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '50%': { transform: 'translate(20px,-24px) scale(1.06)' },
        },
        'spin-slow': { to: { transform: 'rotate(360deg)' } },
        'spin-rev': { to: { transform: 'rotate(-360deg)' } },
        gradient: {
          '0%,100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease both',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 14s ease-in-out infinite',
        'spin-slow': 'spin-slow 28s linear infinite',
        'spin-rev': 'spin-rev 38s linear infinite',
        gradient: 'gradient 8s ease infinite',
        marquee: 'marquee 26s linear infinite',
      },
    },
  },
  plugins: [],
}
