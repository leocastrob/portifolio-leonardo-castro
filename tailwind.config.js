/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0b0f14',
          raised: '#121821',
          line: '#223041',
        },
        paper: {
          DEFAULT: '#e7ecef',
          muted: '#8ca0ac',
        },
        signal: {
          DEFAULT: '#e98a3b',
          strong: '#f5a55f',
        },
        port: {
          DEFAULT: '#49b8b0',
          strong: '#6fd0c8',
        },
      },
      fontFamily: {
        display: ['Archivo', 'system-ui', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        'ring-pulse': {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.04)' },
        },
      },
      animation: {
        'ring-pulse': 'ring-pulse 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
