import request from './request'

// 商品模块接口集合
export const productApi = {
  // 1. 查询所有商品
  getProductList: () => request.get('/product/list'),
  // 2. 根据ID查询商品详情
  getProductById: (id) => request.get(`/product/get/${id}`),
  // 3. 新增商品（管理员）
  addProduct: (data) => request.post('/product/add', data),
  // 4. 修改商品（管理员）
  updateProduct: (data) => request.put('/product/update', data),
  // 5. 删除商品（管理员）
  deleteProduct: (id) => request.delete(`/product/delete/${id}`)
}