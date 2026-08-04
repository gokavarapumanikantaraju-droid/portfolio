/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#050505',
          card: '#0D0D11',
          border: 'rgba(255, 255, 255, 0.08)',
          hover: 'rgba(255, 255, 255, 0.12)',
        },
        crimson: {
          DEFAULT: '#FF0055',
          glow: 'rgba(255, 0, 85, 0.4)',
          dark: '#B3003B',
        },
        royal: {
          DEFAULT: '#0066FF',
          glow: 'rgba(0, 102, 255, 0.4)',
          dark: '#0044B3',
        },
        accent: {
          cyan: '#00F0FF',
          purple: '#7000FF',
          gold: '#FFD700',
        }
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite alternate',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glowPulse: {
          '0%': { boxShadow: '0 0 20px rgba(255, 0, 85, 0.2), 0 0 40px rgba(0, 102, 255, 0.2)' },
          '100%': { boxShadow: '0 0 35px rgba(255, 0, 85, 0.5), 0 0 60px rgba(0, 102, 255, 0.5)' },
        }
      },
      borderRadius: {
        '2xl': '20px',
        '3xl': '28px',
      }
    },
  },
  plugins: [],
}
