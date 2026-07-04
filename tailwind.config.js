/** @type {import('tailwindcss').Config} */
export default {
  // Tailwind's JIT scans these files for class names to generate CSS for.
  // Include .liquid! Otherwise Tailwind purges classes that only appear
  // in your sections/snippets and you get an empty stylesheet in prod.
  content: [
    './layout/**/*.liquid',
    './sections/**/*.liquid',
    './snippets/**/*.liquid',
    './templates/**/*.liquid',
    './templates/**/*.json',
    './src/**/*.{ts,tsx,js}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1a1a2e',
          accent: '#e94560',
        },
      },
    },
  },
  plugins: [],
};
