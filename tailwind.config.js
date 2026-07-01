/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#050505',
          900: '#0a0a0a',
          850: '#0e0e0e',
          800: '#121212',
          700: '#1a1a1a',
          600: '#222222',
          500: '#2a2a2a',
        },
        moss: {
          950: '#0a0f0a',
          900: '#0f1612',
          800: '#16201a',
          700: '#1d2a22',
          600: '#26342b',
          500: '#33432c',
          400: '#4a5e3c',
          300: '#6b8a55',
          200: '#94c07a',
          100: '#bcd9a8',
          50: '#dceccf',
        },
        bud: {
          DEFAULT: '#63C25B',
          dark: '#4ea346',
          deep: '#3d8237',
          glow: '#7aab5d',
        },
        stone: {
          50: '#f5f5f4',
          100: '#e7e5e4',
          200: '#d6d3d1',
          300: '#a8a29e',
          400: '#78716c',
          500: '#57534e',
          600: '#44403c',
          700: '#292524',
          800: '#1c1917',
          900: '#0c0a09',
        },
      },
      fontFamily: {
        display: ['"Clash Display"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        'ultra-tight': '-0.045em',
        'tight-2': '-0.02em',
        'wide-2': '0.18em',
      },
      animation: {
        'float-leaf': 'floatLeaf 18s ease-in-out infinite',
        'float-leaf-slow': 'floatLeaf 28s ease-in-out infinite',
        'float-bud': 'floatBud 7s ease-in-out infinite',
        'glow-pulse': 'glowPulse 5s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'fade-up': 'fadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'fade-in': 'fadeIn 1.2s ease-out forwards',
        'scale-in': 'scaleIn 1s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'spin-slow': 'spin 24s linear infinite',
        'drift': 'drift 14s ease-in-out infinite',
        'mist': 'mist 18s ease-in-out infinite',
        'particle': 'particle 8s linear infinite',
        'reveal-line': 'revealLine 1.4s cubic-bezier(0.65, 0, 0.35, 1) forwards',
        'breathe': 'breathe 4s ease-in-out infinite',
      },
      keyframes: {
        floatLeaf: {
          '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
          '25%': { transform: 'translate(40px, -30px) rotate(15deg)' },
          '50%': { transform: 'translate(80px, 20px) rotate(-10deg)' },
          '75%': { transform: 'translate(30px, 50px) rotate(20deg)' },
        },
        floatBud: {
          '0%, 100%': { transform: 'translateY(0) rotate(-0.4deg)' },
          '50%': { transform: 'translateY(-16px) rotate(0.4deg)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(1)' },
          '50%': { opacity: '0.6', transform: 'scale(1.1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        drift: {
          '0%, 100%': { transform: 'translateX(0) translateY(0)' },
          '50%': { transform: 'translateX(20px) translateY(-10px)' },
        },
        mist: {
          '0%, 100%': { opacity: '0.25', transform: 'translateX(0)' },
          '50%': { opacity: '0.45', transform: 'translateX(40px)' },
        },
        particle: {
          '0%': { transform: 'translateY(0) translateX(0)', opacity: '0' },
          '20%': { opacity: '1' },
          '80%': { opacity: '1' },
          '100%': { transform: 'translateY(-100vh) translateX(20px)', opacity: '0' },
        },
        revealLine: {
          '0%': { transform: 'scaleX(0)', transformOrigin: 'left' },
          '100%': { transform: 'scaleX(1)', transformOrigin: 'left' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.8' },
          '50%': { transform: 'scale(1.04)', opacity: '1' },
        },
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};
