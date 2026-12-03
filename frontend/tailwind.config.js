/** @type {import('tailwindcss').Config} */

/*
 * Design language: vibrant, modern, flat, sharp corners
 *   blue  #326FF8 (primary)   green #82B440 (accent)
 *   white #FFFFFF             elevated #F5F6F7
 *   text  #000000             muted #666666
 */

const blue = {
  50: '#eff4ff',
  100: '#dde8fe',
  200: '#bdd3fe',
  300: '#8fb9fd',
  400: '#5ea5fd',
  500: '#326ff8',
  600: '#2760e6',
  700: '#1d4ec4',
  800: '#1b419c',
  900: '#1a387a',
  950: '#12234b',
}

const leaf = {
  50: '#f5faed',
  100: '#e7f3d5',
  200: '#cee6ac',
  300: '#b2d57f',
  400: '#98c55e',
  500: '#82b440',
  600: '#55782a',
  700: '#486623',
  800: '#3a521d',
  900: '#2c3e16',
  950: '#1a2810',
}

const ink = {
  50: '#ffffff',
  100: '#f5f6f7',
  200: '#e6e6e6',
  300: '#d9d9d9',
  400: '#999999',
  500: '#666666',
  600: '#555555',
  700: '#333333',
  800: '#111111',
  900: '#000000',
  950: '#000000',
}

export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      inherit: 'inherit',
      white: '#ffffff',
      black: '#000000',

      // Theme-aware semantic colours (see main.css)
      surface: 'var(--color-surface)',
      elevated: 'var(--color-elevated)',
      content: 'var(--color-text)',
      muted: 'var(--color-muted)',
      line: 'var(--color-border)',
      brand: 'var(--color-brand-text)',

      // Brand scales: blue leads, leaf green accents
      primary: blue,
      accent: leaf,
      ink,

      // Neutral surfaces -> ink
      gray: ink,
      slate: ink,
      zinc: ink,
      neutral: ink,
      stone: ink,

      green: leaf,
      emerald: leaf,
      lime: leaf,
      teal: leaf,

      blue,
      cyan: blue,
      sky: blue,
      indigo: blue,
      violet: blue,
      purple: blue,
      fuchsia: blue,
      pink: blue,
      rose: blue,

      // Warm families -> ink (keeps the palette disciplined)
      red: ink,
      orange: ink,
      yellow: ink,
      amber: ink,

    },
    fontFamily: {
      sans: ['Poppins', 'system-ui', 'sans-serif'],
      body: ['Poppins', 'system-ui', 'sans-serif'],
      display: ['Poppins', 'system-ui', 'sans-serif'],
      heading: ['Poppins', 'system-ui', 'sans-serif'],
    },
    extend: {
      // Extend (never replace) so text-xs ... text-6xl keep working
      fontSize: {
        'wp-small': ['13px', { lineHeight: '1.8' }],
        'wp-medium': ['20px', { lineHeight: '1.8' }],
        'wp-large': ['36px', { lineHeight: '1.4' }],
        'wp-x-large': ['42px', { lineHeight: '1.4' }],
      },
      maxWidth: {
        site: '2540px',
      },
      spacing: {
        // 4px grid + spacing tokens from the brief
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        5: '20px',
        8: '32px',
        9: '36px',
        10: '40px',
        11: '44px',
        13: '52px',
        'wp-20': '0.44rem',
        'wp-30': '0.67rem',
        'wp-40': '1rem',
        'wp-50': '1.5rem',
        'wp-60': '2.25rem',
        'wp-70': '3.38rem',
      },
      borderRadius: {
        DEFAULT: '3px',
        md: '3px',
        lg: '3px',
        input: '5px',
      },
      boxShadow: {
        none: 'none',
        hover: '0 2px 7px rgba(0, 0, 0, 0.1)',
        focus: '0 0 2px 2px rgba(0, 0, 0, 0.6)',
      },
      zIndex: {
        element: '9',
        dropdown: '9',
        modal: '1000',
        nav: '2147483647',
      },
      transitionDuration: {
        DEFAULT: '200ms',
      },
      transitionTimingFunction: {
        DEFAULT: 'ease-in-out',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'slide-up': 'slideUp 0.2s ease-in-out',
        marquee: 'marqueeScroll 28s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(16px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        marqueeScroll: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
