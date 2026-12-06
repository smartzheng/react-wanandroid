const { createProxyMiddleware } = require('http-proxy-middleware')

module.exports = function (app) {
  app.use(createProxyMiddleware('/api', {
    changeOrigin: true,
    target: 'https://www.wanandroid.com/',
    pathRewrite: {
      '^/api/': '/',
    },
  }))
}