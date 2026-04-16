import colors from './src/theme/colors'

const themeColors = {
  ...colors.base,
  ...colors.dark,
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