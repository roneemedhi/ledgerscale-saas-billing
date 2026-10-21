/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#070b14',
          900: '#0a1020',
          800: '#0e1528',
          700: '#141d36',
          600: '#1b2746',
          500: '#243358',
          400: '#324470',
          300: '#4a5d8c',
        },
        neon: {
          cyan: '#22d3ee',
          blue: '#3b82f6',
          emerald: '#34d399',
          violet: '#818cf8',
          amber: '#fbbf24',
          rose: '#fb7185',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'neon-cyan': '0 0 20px -4px rgba(34, 211, 238, 0.5), 0 0 40px -10px rgba(34, 211, 238, 0.3)',
        'neon-blue': '0 0 20px -4px rgba(59, 130, 246, 0.5), 0 0 40px -10px rgba(59, 130, 246, 0.3)',
        'neon-emerald': '0 0 20px -4px rgba(52, 211, 153, 0.5), 0 0 40px -10px rgba(52, 211, 153, 0.3)',
        'neon-amber': '0 0 20px -4px rgba(251, 191, 36, 0.5), 0 0 40px -10px rgba(251, 191, 36, 0.3)',
        'glow-soft': '0 0 60px -15px rgba(34, 211, 238, 0.15)',
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-slower': 'float 11s ease-in-out infinite',
        'float-slowest': 'float 14s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'spin-slow': 'spin 24s linear infinite',
        'spin-slower': 'spin 40s linear infinite',
        'fade-in-up': 'fadeInUp 0.6s ease-out both',
        'fade-in': 'fadeIn 0.5s ease-out both',
        'drift': 'drift 18s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(-14px) translateX(4px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', filter: 'blur(8px)' },
          '50%': { opacity: '1', filter: 'blur(12px)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        drift: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -20px) scale(1.05)' },
          '66%': { transform: 'translate(-20px, 15px) scale(0.98)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
