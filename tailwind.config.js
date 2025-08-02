const { fontFamily } = require('tailwindcss/defaultTheme');
const colors = require('tailwindcss/colors');

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        // Primary colors
        primary: '#1E1E2D',
        secondary: '#2D2D3A',
        accent: '#F0B90B',
        
        // Text colors
        'text-primary': '#FFFFFF',
        'text-secondary': '#A0A0A0',
        'text-tertiary': '#6B6B7B',
        
        // Background colors
        'bg-primary': '#0F0F18',
        'bg-secondary': '#1A1A24',
        'bg-tertiary': '#242432',
        
        // State colors
        success: '#02C076',
        error: '#F6465D',
        warning: '#F0B90B',
        info: '#2775CA',
        
        // Border colors
        border: '#2D2D3A',
        'border-secondary': '#3D3D4D',
      },
      borderRadius: {
        lg: '0.5rem',
        md: 'calc(0.5rem - 2px)',
        sm: 'calc(0.5rem - 4px)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', ...fontFamily.sans],
      },
      keyframes: {
        'accordion-down': {
          from: { height: 0 },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: 0 },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
      boxShadow: {
        'card': '0 4px 20px rgba(0, 0, 0, 0.2)',
        'button': '0 4px 12px rgba(240, 185, 11, 0.2)',
      },
      spacing: {
        4.5: '1.125rem',
        18: '4.5rem',
        30: '7.5rem',
        38: '9.5rem',
        42: '10.5rem',
        54: '13.5rem',
        66: '16.5rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/container-queries'),
  ],
};
