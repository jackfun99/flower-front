// src/api/request.js - axios请求封装（基础配置）
import axios from 'axios'

// 创建axios实例
const request = axios.create({
  baseURL: '/api', // 接口请求自动添加/api前缀，匹配代理配置
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json;charset=utf-8'
  }
})


// 这一块先不用
// // 请求拦截器（可选，添加token认证）
// request.interceptors.request.use(
//   config => {
//     // 从localStorage获取用户信息，添加token（若后端需要认证）
//     const user = JSON.parse(localStorage.getItem('user') || '{}')
//     if (user.token) {
//       config.headers.Authorization = `Bearer ${user.token}`
//     }
//     return config
//   },
//   error => {
//     console.error('请求拦截器错误：', error)
//     return Promise.reject(error)
//   }
// )
//
// // 响应拦截器
// request.interceptors.response.use(
//   response => {
//     return response.data // 直接返回响应数据体
//   },
//   error => {
//     console.error('响应错误：', error)
//     // 统一错误提示
//     if (error.response) {
//       alert(`请求失败：${error.response.status} - ${error.response.data.message || '未知错误'}`)
//     } else {
//       alert('网络异常，请检查后端服务是否启动')
//     }
//     return Promise.reject(error)
//   }
// )

export default request