/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#040E1E',
          900: '#07172F',
          800: '#0B1F3A',
          700: '#102A4C',
        },
        electric: '#1677FF',
        cyanbrand: '#35D5FF',
        lightblue: '#EEF5FF',
        ink: '#172B4D',
        muted: '#8DA4C3',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 20px 50px -15px rgba(3, 10, 24, 0.7)',
        glow: '0 0 36px -8px rgba(53, 213, 255, 0.35)',
      },
    },
  },
  plugins: [],
}
