/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Same palette as the app (Tlk tokens): primary #7867B4, background #F8EDDD.
        primary: { DEFAULT: '#7867B4', dark: '#5A4A96', soft: '#EDE8F7' },
        background: '#F8EDDD',
        cream: '#FDF8F1',
        ink: '#1B1730',
        dark: '#101214',
        darkCard: '#191C1F',
        darkBorder: '#2A2E33',
        accent: '#F8EDDD',
        enterprise: '#3B5BDB',
      },
      borderRadius: {
        card: '20px',
        fab: '28px',
      },
      boxShadow: {
        card: '0 8px 32px rgba(27, 23, 48, 0.08)',
        glow: '0 0 60px rgba(120, 103, 180, 0.35)',
      },
      fontFamily: {
        genty: ['var(--font-genty)', 'Georgia', 'serif'],
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        floatSlow: { '0%,100%': { transform: 'translateY(0) rotate(0deg)' }, '50%': { transform: 'translateY(-12px) rotate(1.5deg)' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        wave: { '0%,100%': { transform: 'scaleY(0.25)' }, '50%': { transform: 'scaleY(1)' } },
        shine: { '0%': { transform: 'translateX(-120%) skewX(-20deg)' }, '100%': { transform: 'translateX(220%) skewX(-20deg)' } },
        spinSlow: { to: { transform: 'rotate(360deg)' } },
        scan: { '0%,100%': { top: '0%' }, '50%': { top: '100%' } },
        ring: { '0%': { transform: 'scale(1)', opacity: '0.5' }, '100%': { transform: 'scale(1.9)', opacity: '0' } },
        key: { '0%,60%,100%': { transform: 'translateY(0)' }, '75%': { transform: 'translateY(3px)' } },
        transfer: { '0%': { left: '2rem', opacity: '0' }, '15%': { opacity: '1' }, '85%': { opacity: '1' }, '100%': { left: 'calc(100% - 2.75rem)', opacity: '0' } },
        blob: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(24px,-18px) scale(1.08)' },
          '66%': { transform: 'translate(-18px,14px) scale(0.95)' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        floatSlow: 'floatSlow 7s ease-in-out infinite',
        marquee: 'marquee 38s linear infinite',
        wave: 'wave 1.1s ease-in-out infinite',
        shine: 'shine 3.6s ease-in-out infinite',
        spinSlow: 'spinSlow 8s linear infinite',
        ring: 'ring 2.2s ease-out infinite',
        scan: 'scan 2.4s ease-in-out infinite',
        key: 'key 1.8s ease-in-out infinite',
        transfer: 'transfer 2s ease-in-out infinite',
        blob: 'blob 16s ease-in-out infinite',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
