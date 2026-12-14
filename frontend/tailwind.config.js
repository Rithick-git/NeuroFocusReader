export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        body: ['Inter', 'system-ui', 'sans-serif'],
        dyslexia: ['OpenDyslexic', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px rgba(15, 23, 42, 0.12)',
      },
      backgroundImage: {
        'soft-gradient': 'radial-gradient(circle at top left, rgba(167, 139, 250, 0.24), transparent 35%), radial-gradient(circle at bottom right, rgba(56, 189, 248, 0.18), transparent 30%)',
      },
    },
  },
  plugins: [],
}
