/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#09090B',
        carbon: '#111115',
        silver: '#D4D4D8',
        'max-orange': '#FF5500',
        'max-orange-glow': '#FF6B1A',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.04em',
        technical: '0.18em',
      },
      backgroundImage: {
        'radial-studio':
          'radial-gradient(circle at 50% 45%, rgba(255, 85, 0, 0.12) 0%, rgba(212, 212, 216, 0.05) 32%, rgba(9, 9, 11, 0) 70%)',
      },
    },
  },
  plugins: [],
};
