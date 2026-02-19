/** @type {import('tailwindcss').Config} */
export default {
  content: ['./**/*.{html,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        /* Primary */
        'primary-red-gray':   'var(--color-primary-red-gray)',
        'primary-red':        'var(--color-primary-red)',
        'primary-orange':     'var(--color-primary-orange)',

        /* Secondary / WarmGray */
        'warm-gray-1': 'var(--color-warm-gray-1)',
        'warm-gray-2': 'var(--color-warm-gray-2)',
        'warm-gray-3': 'var(--color-warm-gray-3)',

        /* Secondary / Red */
        'secondary-red-1': 'var(--color-secondary-red-1)',
        'secondary-red-2': 'var(--color-secondary-red-2)',
        'secondary-red-3': 'var(--color-secondary-red-3)',
        'secondary-red-4': 'var(--color-secondary-red-4)',
        'secondary-red-5': 'var(--color-secondary-red-5)',
        'secondary-red-6': 'var(--color-secondary-red-6)',
        'secondary-red-7': 'var(--color-secondary-red-7)',

        /* Secondary / Yellow */
        'secondary-yellow-1': 'var(--color-secondary-yellow-1)',
        'secondary-yellow-2': 'var(--color-secondary-yellow-2)',
        'secondary-yellow-3': 'var(--color-secondary-yellow-3)',
      },
      fontFamily: {
        'welcome-bd': ['var(--font-welcome-bd)'],
        'welcome-rg': ['var(--font-welcome-rg)'],
      },
      fontSize: {
        'hero-title':    'var(--text-hero-title)',
        'hero-subtitle': 'var(--text-hero-subtitle)',
        'hero-context':  'var(--text-hero-context)',
      },
    },
  },
  plugins: [],
};
