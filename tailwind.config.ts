import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ['Courier New', 'Courier', 'monospace'],
        sans: ['Arial', 'Helvetica', 'sans-serif'],
      },
      colors: {
        'unstuck-red': '#FF0000',
        'unstuck-black': '#000000',
        'unstuck-white': '#FFFFFF',
        'unstuck-gray': '#1a1a1a',
        'unstuck-yellow': '#FFE600',
      },
      animation: {
        'marquee': 'marquee 12s linear infinite',
        'marquee2': 'marquee2 12s linear infinite',
        'flash': 'flash 0.5s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        marquee2: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        flash: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
