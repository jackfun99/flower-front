module.exports = {
  devServer: {
    historyApiFallback: true, // 兜底转发生效，解决刷新404
    proxy: {
      // 只代理以/api开头的接口请求，不拦截前端路由请求
      '/api': {
        target: 'http://localhost:8080', // 后端基础地址
        changeOrigin: true, // 开启跨域
        ws: true,
        pathRewrite: {
          '^/api': '' // 转发时去除/api前缀，匹配后端无前缀接口
        }
      }
    },
    port: 8081,
    open: true
  }
}