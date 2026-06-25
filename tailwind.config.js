/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#1B2A3D',
        'navy-deep': '#0b111c',
        indigo: { brand: '#4b0082', soft: '#6a3fb5', deep: '#2a1a4d' },
        gold: '#ebd329',
        sky: '#4cb8da',
        ink: '#1B2A3D',
        muted: '#5a6473',
        line: '#e7e9f0',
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
      },
      animation: { 'fade-up': 'fade-up 0.7s ease both' },
    },
  },
  plugins: [],
}
