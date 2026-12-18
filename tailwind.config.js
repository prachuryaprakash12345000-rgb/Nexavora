/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#070816',
          alt: '#0A0B24',
          card: '#0E1030',
          cardFrom: '#141040',
          cardTo: '#0B0C28',
          border: '#3A2E8A',
          borderMuted: '#3B2F73',
          muted: '#B4BBD0',
          white: '#F5F7FA',
          purple: '#7C3AED',
          pink: '#DB2777',
          orange: '#FF941F',
          orangeLight: '#FFB35C',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '20px',
      },
      boxShadow: {
        card: '0 8px 32px -4px rgba(124, 58, 237, 0.14), 0 0 1px 0 rgba(58, 46, 138, 0.8)',
        cardHover: '0 16px 40px -6px rgba(255, 148, 31, 0.18), 0 0 24px -4px rgba(124, 58, 237, 0.25)',
        orangeGlow: '0 6px 24px -2px rgba(255, 148, 31, 0.42)',
        purpleGlow: '0 6px 24px -2px rgba(124, 58, 237, 0.42)',
      },
    },
  },
  plugins: [],
};
