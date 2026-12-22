import type { Config } from 'tailwindcss';
import { fontFamily } from 'tailwindcss/defaultTheme';
import animate from 'tailwindcss-animate';

const config: Config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1rem', sm: '1.5rem', lg: '2rem' },
      screens: { '2xl': '1200px' },
    },
    extend: {
      colors: {
        'on-primary': '#FFFFFF', 'primary-container': '#F5EFF5', 'on-primary-container': '#2B102D',
        'on-secondary': '#FFFFFF', 'secondary-container': '#FFEED9', 'on-secondary-container': '#422C00',
        'accent-ochre': '#A67C2E', 'tertiary': '#296A49', 'on-tertiary': '#FFFFFF',
        'tertiary-container': '#E8F3ED', 'on-tertiary-container': '#003921',
        'surface': '#F2F5F7', 'surface-header': '#F7F6F2',
        'surface-container-lowest': '#FFFFFF', 'surface-container-low': '#F8FAFB',
        'surface-container': '#EBF0F3', 'surface-container-high': '#E2E8ED',
        'on-surface': '#2B102D', 'on-surface-variant': '#5A4D5B',
        'outline': '#7E747C', 'outline-variant': '#D8E0E6',
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
          soft: 'hsl(var(--primary-soft))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        // Green accent: used for "verified / positive" states and secondary CTAs.
        leaf: {
          DEFAULT: 'hsl(var(--leaf))',
          foreground: 'hsl(var(--leaf-foreground))',
          soft: 'hsl(var(--leaf-soft))',
        },
        // Amber: reserved for the legal disclaimer.
        notice: {
          DEFAULT: 'hsl(var(--notice))',
          foreground: 'hsl(var(--notice-foreground))',
          border: 'hsl(var(--notice-border))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      spacing: { 'gutter-xs': '4px', 'gutter-sm': '8px', 'gutter-md': '16px', 'gutter-lg': '24px', 'gutter-xl': '32px', section: '48px', 'page-margin': '24px' },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: '6px',
        xl: '20px',
      },
      fontFamily: {
        // Hind covers Latin + Devanagari in one family, so Hindi and English text match.
        sans: ['var(--font-sans)', ...fontFamily.sans],
        // Latin glyphs come from Noto Serif; Devanagari falls through to Noto Serif Devanagari.
        serif: ['var(--font-serif-latin)', 'var(--font-serif-deva)', ...fontFamily.serif],
        display: ['Noto Serif', 'sans-serif'], headline: ['Noto Serif', 'sans-serif'],
        title: ['Hind', 'sans-serif'], body: ['Hind', 'sans-serif'], label: ['Hind', 'sans-serif'],
      },
      fontSize: {
        'headline-lg': ['28px', { lineHeight: '36px', letterSpacing: '-0.25px', fontWeight: '600' }],
        'headline-md': ['22px', { lineHeight: '30px', fontWeight: '600' }],
        'title-md': ['16px', { lineHeight: '24px', fontWeight: '600' }],
        'body-md': ['15px', { lineHeight: '24px' }], 'body-sm': ['13px', { lineHeight: '20px' }],
        'label-md': ['13px', { lineHeight: '18px', fontWeight: '500' }],
        'label-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.8px', fontWeight: '600' }],
      },
    },
  },
  plugins: [animate],
};

export default config;
