/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        zypp: {
          green: '#00D26A',
          emerald: '#10B981',
          dark: '#090D16',
          alabaster: '#F8FAFC',
        },
      },
      boxShadow: {
        'executive': '0 1px 2px rgba(9, 13, 22, 0.04), 0 8px 24px -4px rgba(9, 13, 22, 0.06)',
        'glow-green': '0 0 0 1px rgba(0, 210, 106, 0.35), 0 8px 24px -6px rgba(0, 210, 106, 0.22)',
        'phone': '0 24px 60px -12px rgba(9, 13, 22, 0.35), 0 0 0 1px rgba(255,255,255,0.08)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        slideUpSpring: {
          '0%': { opacity: '0', transform: 'translateY(10px) scale(0.985)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        waveBar: {
          '0%, 100%': { transform: 'scaleY(0.35)' },
          '50%': { transform: 'scaleY(1)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.8s infinite linear',
        'slide-up': 'slideUpSpring 0.32s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
    },
  },
  plugins: [],
}
