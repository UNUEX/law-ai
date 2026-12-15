import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#0F1629', mid: '#1C2333', light: '#2A3450' },
        gold: { DEFAULT: '#C9A84C', light: '#E8C97A', muted: '#A8893A', bg: '#FAF5E8' },
        cream: '#F8F7F4',
        border: { DEFAULT: '#E8E6E1', mid: '#D4D0C8' },
        text: { DEFAULT: '#1A1A2E', mid: '#4A4A6A', light: '#8A8AA0' },
        success: { DEFAULT: '#1E8C6E', bg: '#E8F5F1' },
        danger: { DEFAULT: '#C94C4C', bg: '#FBE8E8' },
        amber: { DEFAULT: '#C9854C', bg: '#FBF0E8' },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '2xs': '10px', xs: '11px', sm: '12px', base: '13px',
        md: '14px', lg: '15px', xl: '16px', '2xl': '18px',
        '3xl': '20px', '4xl': '24px', '5xl': '32px', '6xl': '44px', '7xl': '62px',
      },
      spacing: {
        '4.5': '1.125rem', '5.5': '1.375rem', '6.5': '1.625rem',
        '7.5': '1.875rem', '8.5': '2.125rem', '9.5': '2.375rem',
        '13': '3.25rem', '15': '3.75rem', '18': '4.5rem',
        '22': '5.5rem', '26': '6.5rem',
      },
      borderRadius: {
        sm: '6px', DEFAULT: '8px', md: '10px', lg: '12px',
        xl: '14px', '2xl': '16px',
      },
      boxShadow: {
        card: '0 4px 16px rgba(15,22,41,0.06)',
        'card-hover': '0 8px 32px rgba(15,22,41,0.10)',
        hero: '0 24px 64px rgba(15,22,41,0.10)',
      },
    },
  },
  plugins: [],
}

export default config
