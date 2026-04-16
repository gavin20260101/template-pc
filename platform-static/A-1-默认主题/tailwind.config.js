import colors from './src/theme/colors'

const themeColors = {
  ...colors.base,
  ...colors.default,
}

export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: themeColors,
    },
  },
  plugins: [],
}