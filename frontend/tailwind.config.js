/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#F25C24',
          orangeBright: '#FF6B35',
          orangeDeep: '#D94412',
          dark: '#0B0B0B',
          charcoal: '#151515',
          light: '#F5F5F3',
          card: '#FFFFFF',
          muted: '#6E6E6A',
          border: '#E5E5E0',
        },
      },
      fontFamily: {
        display: ['"Inter Tight Variable"', '"Inter Tight"', 'sans-serif'],
        sans: ['"Inter Variable"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        card: '16px',
        pill: '999px',
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(11, 11, 11, 0.08)',
        card: '0 20px 50px -12px rgba(11, 11, 11, 0.14)',
      },
    },
  },
  plugins: [],
};
