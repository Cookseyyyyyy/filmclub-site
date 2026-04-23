import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b0b0d',
        cream: '#f4f1ea',
        amber: '#e8c878',
        amberDeep: '#c89a3c',
        rust: '#b3553b',
        coral: '#ff6b5b',
        teal: '#3fb6a8',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
      },
      keyframes: {
        flicker: {
          '0%,19%,21%,23%,25%,54%,56%,100%': { opacity: '1' },
          '20%,24%,55%': { opacity: '0.55' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        creditRoll: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(-100%)' },
        },
      },
      animation: {
        flicker: 'flicker 4s linear infinite',
        marquee: 'marquee 40s linear infinite',
        creditRoll: 'creditRoll 60s linear infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
