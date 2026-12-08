/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#15549A',
          hover: '#1D63B8',
          light: '#EBF3FC',
        },
        navy: {
          deep: '#06142E',
          panel: '#081733',
        },
        surface: {
          base: '#FFFFFF',
          subtle: '#F4F7FB',
        },
        ink: {
          main: '#1E293B',
          muted: '#64748B',
        },
        line: {
          subtle: '#E2E8F0',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(6, 20, 46, 0.06), 0 1px 2px rgba(6, 20, 46, 0.04)',
        'card-hover': '0 8px 20px rgba(6, 20, 46, 0.08)',
      },
    },
  },
  plugins: [],
};
