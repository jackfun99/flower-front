// 导入封装好的axios实例
import request from './request'

// 用户模块接口集合（与后端UserController接口完全对应）
export const userApi = {
    // 1. 查询所有用户列表
    // 后端接口：GET /user/list
    getUserList: () => request.get('/user/list'),

    // 2. 根据ID查询单个用户详情
    // 后端接口：GET /user/get/{id}
    getUserId: (id) => request.get(`/user/get/${id}`),

    // 3. 新增用户（管理员）
    // 后端接口：POST /user/add，请求体为User对象（JSON格式）
    addUser: (userData) => request.post('/user/add', userData),

    // 4. 修改用户信息（管理员）
    // 后端接口：PUT /user/update，请求体为User对象（JSON格式）
    updateUser: (userData) => request.put('/user/update', userData),

    // 5. 根据ID删除用户（管理员）
    // 后端接口：DELETE /user/delete/{id}
    deleteUser: (id) => request.delete(`/user/delete/${id}`),

    // 6. 用户登录验证
    // 后端接口：POST /user/login，请求体为{username, password}，返回用户信息（隐藏密码）
    userLogin: (loginForm) => request.post('/user/login', loginForm)
}