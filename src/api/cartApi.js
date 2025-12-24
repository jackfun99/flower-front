import request from './request'

export const cartApi = {
  // 1. 查询当前用户购物车
  getCartList: (userId) => request.get(`/cart/list/${userId}`),
  // 2. 添加商品到购物车
  addToCart: (data) => request.post('/cart/add', data),
  // 3. 修改购物车商品数量
  updateCartNum: (data) => request.put('/cart/update', data),
  // 4. 删除购物车商品
  deleteCartItem: (id) => request.delete(`/cart/delete/${id}`)
}
