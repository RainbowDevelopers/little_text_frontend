/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  // hover: styles apply only where hovering exists, so nothing sticks or jumps on touch.
  future: { hoverOnlyWhenSupported: true },
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        black: '#000000',
        white: '#FFFFFF',
        gray: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0A0A0A',
        },
      },
      fontFamily: {
        sans: [
          'var(--font-inter)',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'sans-serif',
        ],
      },
      spacing: {
        'xs': '8px',
        'sm': '16px',
        'md': '24px',
        'lg': '32px',
        'xl': '48px',
        '2xl': '64px',
        '3xl': '96px',
        '4xl': '128px',
      },
      // Fluid scale: each step grows smoothly from a 360px phone to a 1440px screen.
      fontSize: {
        xs: ['0.8125rem', { lineHeight: '1.5' }],
        sm: ['0.875rem', { lineHeight: '1.55' }],
        base: ['clamp(1rem, 0.975rem + 0.11vw, 1.0625rem)', { lineHeight: '1.65' }],
        lg: ['clamp(1.0625rem, 1.01rem + 0.23vw, 1.1875rem)', { lineHeight: '1.6' }],
        xl: ['clamp(1.125rem, 1.06rem + 0.3vw, 1.3125rem)', { lineHeight: '1.4' }],
        '2xl': ['clamp(1.25rem, 1.12rem + 0.57vw, 1.625rem)', { lineHeight: '1.3' }],
        '3xl': ['clamp(1.5rem, 1.3rem + 0.9vw, 2.125rem)', { lineHeight: '1.22' }],
        '4xl': ['clamp(1.75rem, 1.4rem + 1.5vw, 2.75rem)', { lineHeight: '1.15' }],
        '5xl': ['clamp(2rem, 1.55rem + 1.9vw, 3.25rem)', { lineHeight: '1.1' }],
        '6xl': ['clamp(2.125rem, 1.6rem + 2.2vw, 3.75rem)', { lineHeight: '1.08' }],
      },
      boxShadow: {
        'sm': '0 1px 2px rgba(0, 0, 0, 0.05)',
        'md': '0 1px 3px rgba(0, 0, 0, 0.1)',
        'lg': '0 4px 6px rgba(0, 0, 0, 0.1)',
        'glow': '0 0 20px rgba(255, 255, 255, 0.5)',
      },
      backgroundImage: {
        'gradient-dark': 'linear-gradient(135deg, #000000 0%, #171717 50%, #000000 100%)',
        'gradient-subtle': 'linear-gradient(135deg, #171717 0%, #525252 50%, #171717 100%)',
        'gradient-black': 'linear-gradient(to right, #000000, #171717, #000000)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
