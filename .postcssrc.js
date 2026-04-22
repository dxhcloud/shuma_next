module.exports = {
  plugins: {
    'postcss-pxtorem': {
      rootValue: 750,
      unitPrecision: 8,
      propList: ['*'],
      selectorBlackList: ['.am-'],
      // selectorBlackList: [/^\.html/], //排除html样式
      replace: true,
      mediaQuery: false,
      minPixelValue: 0,
    },
  },
}
