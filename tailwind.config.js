/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        script: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      colors: {
        night: '#0f0f0f',
        roseSoft: '#f6b5c8',
        wine: '#7d1d35',
        champagne: '#fff5f7',
      },
      boxShadow: {
        glow: '0 0 60px rgba(246,181,200,0.22)',
        wine: '0 24px 80px rgba(125,29,53,0.32)',
      },
      backgroundImage: {
        'soft-radial':
          'radial-gradient(circle at top, rgba(246,181,200,0.18), transparent 34rem), radial-gradient(circle at 80% 20%, rgba(125,29,53,0.26), transparent 24rem), linear-gradient(180deg, #151112 0%, #0f0f0f 48%, #120b0d 100%)',
      },
    },
  },
  plugins: [],
};
