// vue.config.js 正确配置示例（单代理）
module.exports = {
  devServer: {
    // proxy 必须是 Object 类型，配置后端接口代理，解决跨域
    proxy: {
      // 匹配所有以 /api 开头的请求路径
      '/api': {
        target: 'http://localhost:8080', // 后端接口基础路径（你的后端服务地址）
        changeOrigin: true, // 是否开启跨域模拟（必须为 true，解决跨域问题）
        pathRewrite: {
          // 重写路径：去掉请求路径中的 /api 前缀（可选，根据后端配置调整）
          // 例如前端请求 /api/user/getByUsername，会转发为 http://localhost:8080/api/user/getByUsername
          '^/api': '/api' 
        }
      }
    },
    port: 8081, // 前端项目端口（避免与后端 8080 冲突）
    open: true // 启动项目后自动打开浏览器
  }
}