/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Be Vietnam Pro"', 'Inter', 'system-ui', 'sans-serif'] },
      colors: {
        space: { 900: '#030014', 800: '#0a0a23' },
        neon: { violet: '#7c3aed', sky: '#38bdf8' },
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        ring: {
          '0%': { boxShadow: '0 0 0 0 rgba(56,189,248,.55)' },
          '100%': { boxShadow: '0 0 0 16px rgba(56,189,248,0)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 120s linear infinite',
        ring: 'ring 1.4s ease-out infinite',
      },
    },
  },
  plugins: [],
}
