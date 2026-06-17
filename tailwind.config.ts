import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f5f5f5',
          100: '#e0e0e0',
          200: '#b3b3b3',
          300: '#808080',
          400: '#4d4d4d',
          500: '#333333',
          600: '#262626',
          700: '#1a1a1a',
          800: '#0d0d0d',
          900: '#0a0a0a',
        },
        gold: {
          50: '#faf7ef',
          100: '#f5edd9',
          200: '#e8d6b0',
          300: '#d9bf85',
          400: '#c9a962',
          500: '#b89442',
          600: '#9a7a35',
          700: '#755e28',
          800: '#50411b',
          900: '#2a220e',
        },
        cinnabar: {
          50: '#fdf3f3',
          100: '#fbe3e3',
          200: '#f5b9b9',
          300: '#ea8a8a',
          400: '#dc5a5a',
          500: '#a62b2b',
          600: '#8a2020',
          700: '#6d1818',
          800: '#4f1010',
          900: '#2e0a0a',
        },
        cream: {
          50: '#fdfbf7',
          100: '#faf5eb',
          200: '#f5f0e6',
          300: '#e8dfc9',
          400: '#d4c7a3',
          500: '#b8a67a',
          600: '#96855a',
          700: '#736442',
          800: '#4d422b',
          900: '#2a2417',
        },
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', 'serif'],
        sans: ['"Noto Sans SC"', 'sans-serif'],
      },
      boxShadow: {
        'gold': '0 0 20px rgba(201, 169, 98, 0.3)',
        'gold-hover': '0 0 30px rgba(201, 169, 98, 0.5)',
        'card': '0 4px 20px rgba(0, 0, 0, 0.3)',
      },
      backgroundImage: {
        'ink-gradient': 'linear-gradient(180deg, #1a1a1a 0%, #0d0d0d 100%)',
        'gold-gradient': 'linear-gradient(135deg, #c9a962 0%, #9a7a35 100%)',
        'pattern': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c9a962' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'pulse-gold': 'pulseGold 2s infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(201, 169, 98, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(201, 169, 98, 0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
