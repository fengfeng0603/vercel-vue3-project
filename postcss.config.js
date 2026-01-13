export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
    'postcss-pxtorem': {
      rootValue: 37.5, // 根字体大小，对应设计稿宽度 375px
      propList: ['*'], // 转换所有属性
      selectorBlackList: ['.ignore', '.hairlines'], // 不转换的类名
      minPixelValue: 2, // 小于等于 2px 不转换
    },
  },
}
