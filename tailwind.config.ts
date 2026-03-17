import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@rider-ui/react/dist/**/*.{js,mjs}',
  ],
  darkMode: 'class',
  theme: {
    fontFamily: {
      sans: [
        'Inter',
        'ui-sans-serif',
        'system-ui',
        '-apple-system',
        'BlinkMacSystemFont',
        'Segoe UI',
        'Roboto',
        'Helvetica Neue',
        'Arial',
        'sans-serif',
      ],
      mono: [
        'ui-monospace',
        'SFMono-Regular',
        'Menlo',
        'Monaco',
        'Consolas',
        'monospace',
      ],
    },
    screens: {
      xs: '576px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      // Colores usando sistema HSL de rider-ui
      colors: {
        // Primary colors
        primary: {
          DEFAULT: 'hsl(var(--rider-primary))',
          foreground: 'hsl(var(--rider-primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--rider-secondary))',
          foreground: 'hsl(var(--rider-secondary-foreground))',
        },

        // Surface colors
        background: 'hsl(var(--rider-background))',
        foreground: 'hsl(var(--rider-foreground))',
        card: {
          DEFAULT: 'hsl(var(--rider-card))',
          foreground: 'hsl(var(--rider-card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--rider-popover))',
          foreground: 'hsl(var(--rider-popover-foreground))',
        },

        // State colors
        muted: {
          DEFAULT: 'hsl(var(--rider-muted))',
          foreground: 'hsl(var(--rider-muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--rider-accent))',
          foreground: 'hsl(var(--rider-accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--rider-destructive))',
          foreground: 'hsl(var(--rider-destructive-foreground))',
        },
        success: {
          DEFAULT: 'hsl(var(--rider-success))',
          foreground: 'hsl(var(--rider-success-foreground))',
        },
        warning: {
          DEFAULT: 'hsl(var(--rider-warning))',
          foreground: 'hsl(var(--rider-warning-foreground))',
        },

        // UI colors
        border: 'hsl(var(--rider-border))',
        input: 'hsl(var(--rider-input))',
        ring: 'hsl(var(--rider-ring))',
      },
      accentColor: {
        primary: 'hsl(var(--rider-primary))',
        destructive: 'hsl(var(--rider-destructive))',
      },
      borderRadius: {
        lg: 'var(--rider-radius)',
        md: 'calc(var(--rider-radius) - 2px)',
        sm: 'calc(var(--rider-radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'fade-out': {
          from: { opacity: '1' },
          to: { opacity: '0' },
        },
        'slide-in-from-top': {
          from: { transform: 'translateY(-100%)' },
          to: { transform: 'translateY(0)' },
        },
        'slide-in-from-bottom': {
          from: { transform: 'translateY(100%)' },
          to: { transform: 'translateY(0)' },
        },
        'slide-in-from-left': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
        'slide-in-from-right': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.2s ease-out',
        'fade-out': 'fade-out 0.2s ease-out',
        'slide-in-from-top': 'slide-in-from-top 0.3s ease-out',
        'slide-in-from-bottom': 'slide-in-from-bottom 0.3s ease-out',
        'slide-in-from-left': 'slide-in-from-left 0.3s ease-out',
        'slide-in-from-right': 'slide-in-from-right 0.3s ease-out',
      },
      typography: {
        DEFAULT: {
          css: {
            color: 'hsl(var(--rider-foreground))',
            maxWidth: '65ch',
          },
        },
        invert: {
          css: {
            color: 'hsl(var(--rider-foreground))',
          },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

export default config;
