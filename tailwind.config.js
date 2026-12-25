/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Background palette — futuristic dark
        'dark-bg': '#030712',
        'dark-card': '#0B1120',
        'dark-border': '#111827',

        // Primary
        'primary-cyan': '#00E5FF',
        'primary-purple': '#7C4FFD',
        'primary-blue': '#3B82F6',

        // Accent
        'accent-teal': '#00FFD5',
        'accent-pink': '#FF2E9A',
        'accent-yellow': '#FFD166',

        // Legacy — kept for backward-compat in any leftover classes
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
        },
        // Light-mode palette
        'light-bg': '#F8FAFC',
        'light-card': '#F1F5F9',
        'light-border': '#E2E8F0',

        // Custom shades used in components for light/dark compliance
        'slate-150': '#F1F5F9',
        'slate-205': '#E2E8F0',
        'slate-250': '#E2E8F0',
        'slate-350': '#CBD5E1',
        'slate-405': '#94A3B8',
        'slate-450': '#94A3B8',
        'slate-505': '#64748B',
        'slate-550': '#64748B',
        'slate-555': '#475569',
        'slate-605': '#475569',
        'slate-650': '#475569',
        'slate-655': '#334155',
        'slate-750': '#334155',
        'slate-850': '#1E293B',
        'slate-855': '#1E293B',
        'slate-905': '#0F172A',
        'slate-909': '#0F172A',

        'blue-955': '#1E3A8A',
        'blue-650': '#2563EB',
        'blue-605': '#2563EB',
        'blue-450': '#60A5FA',
        'blue-550': '#3B82F6',

        'amber-955': '#78350F',
        'amber-705': '#B45309',
        'amber-405': '#F59E0B',
        'amber-250': '#FDE68A',

        'pink-550': '#EC4899',
        'purple-450': '#818CF8',
      },

      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'Cambria', 'serif'],
        mono: ['"JetBrains Mono"', 'Fira Code', 'monospace'],
        grotesk: ['Inter', 'sans-serif'],
        sora: ['Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },

      animation: {
        // Existing
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite alternate',
        'spin-slow': 'spin 12s linear infinite',

        // New
        'aurora': 'aurora 60s ease-in-out infinite',
        'gradient-x': 'gradient-x 8s ease-in-out infinite',
        'gradient-y': 'gradient-y 8s ease-in-out infinite',
        'gradient-xy': 'gradient-xy 8s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s infinite',
        'ripple': 'ripple 0.7s ease-out',
        'circuit-flow': 'circuitFlow 12s linear infinite',
        'orbit': 'orbit 20s linear infinite',
        'atom-spin': 'atomSpin 16s linear infinite',
        'hologram-rotate': 'hologramRotate 20s linear infinite',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
        'scanline': 'scanline 3s linear infinite',
        'noise': 'noise 0.3s steps(10) infinite',
      },

      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(1deg)' },
        },
        glowPulse: {
          '0%': { boxShadow: '0 0 20px rgba(255, 0, 85, 0.2), 0 0 40px rgba(0, 102, 255, 0.2)' },
          '100%': { boxShadow: '0 0 35px rgba(255, 0, 85, 0.5), 0 0 60px rgba(0, 102, 255, 0.5)' },
        },
        aurora: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-10px) scale(1.05)' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'gradient-y': {
          '0%, 100%': { backgroundPosition: '50% 0%' },
          '50%': { backgroundPosition: '50% 100%' },
        },
        'gradient-xy': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        ripple: {
          '0%': { transform: 'scale(0.95)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.7' },
          '100%': { transform: 'scale(1)', opacity: '0' },
        },
        circuitFlow: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg) scaleX(1) scaleY(1)' },
          '33%': { transform: 'rotate(120deg) scaleX(1.05) scaleY(0.95)' },
          '66%': { transform: 'rotate(240deg) scaleX(0.95) scaleY(1.05)' },
          '100%': { transform: 'rotate(360deg) scaleX(1) scaleY(1)' },
        },
        atomSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        hologramRotate: {
          '0%': { transform: 'rotateX(0deg) rotateY(0deg)' },
          '100%': { transform: 'rotateX(360deg) rotateY(360deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        noise: {
          '0%, 100%': { opacity: '0.02' },
          '10%': { opacity: '0.05' },
          '20%': { opacity: '0.03' },
        },
      },

      backdropBlur: {
        xs: '2px',
      },

      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #00E5FF 0%, #7C4FFD 50%, #3B82F6 100%)',
        'gradient-accent': 'linear-gradient(135deg, #00FFD5 0%, #FF2E9A 50%, #FFD166 100%)',
        'gradient-cyan-purple': 'linear-gradient(135deg, #00E5FF 0%, #7C4FFD 100%)',
        'gradient-text': 'linear-gradient(90deg, #00E5FF 0%, #7C4FFD 50%, #FF2E9A 100%)',
      },

      transitionProperty: {
        'height': 'height',
        'width': 'width',
        'spacing': 'margin, padding',
      },
    },
  },
  plugins: [],
};
