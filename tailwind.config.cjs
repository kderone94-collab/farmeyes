/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        fe: {
          green: '#1D9E75', 'green-l': '#E1F5EE', 'green-d': '#085041',
          amber: '#BA7517', 'amber-l': '#FAEEDA', 'amber-d': '#633806',
          red: '#E24B4A', 'red-l': '#FCEBEB', 'red-d': '#501313',
          blue: '#378ADD', 'blue-l': '#E6F1FB', 'blue-d': '#0C447C',
          bg: '#F7F6F2', surface: '#FFFFFF', text: '#1A1A18', muted: '#888780',
        }
      },
      fontFamily: { sans: ['"DM Sans"', 'sans-serif'], mono: ['"DM Mono"', 'monospace'] }
    }
  },
  plugins: []
}
