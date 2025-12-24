import request from './request'

export const orderApi = {
  // 1. 生成订单
  createOrder: (data) => request.post('/order/add', data),
  // 2. 查询当前用户订单
  getOrderList: (userId) => request.get(`/order/list/${userId}`),
  // 3. 修改订单状态（管理员/用户确认收货）
  updateOrderStatus: (data) => request.put('/order/updateStatus', data)
}