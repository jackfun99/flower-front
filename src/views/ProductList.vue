<!-- Product.vue（商品列表页面） -->
<template>
  <div class="product-container">
    <el-main>
      <div class="product-header">
        <h3>商品列表</h3>
        <el-input 
          placeholder="请输入商品名称搜索" 
          prefix-icon="el-icon-search"
          style="width: 300px;"
        ></el-input>
      </div>
      <el-table :data="productTableList" border style="width: 100%; margin-top: 20px;">
        <el-table-column prop="id" label="商品ID" align="center"></el-table-column>
        <el-table-column prop="name" label="商品名称" align="center"></el-table-column>
        <el-table-column prop="price" label="商品价格" align="center">
          <template #default="scope">
            ¥{{ scope.row.price.toFixed(2) }}
          </template>
        </el-table-column>
        <el-table-column prop="stock" label="库存数量" align="center"></el-table-column>
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <el-button type="primary" size="mini">查看详情</el-button>
            <el-button type="success" size="mini" @click="addToCart(scope.row.id)">加入购物车</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-main>
  </div>
</template>

<script>
export default {
  name: 'Product',
  data() {
    return {
      productTableList: []
    }
  },
  mounted() {
    this.loadProductTableList();
    // 验证登录状态
    if (!localStorage.getItem('user')) {
      this.$router.push('/login');
      this.$message.warning('请先登录！');
    }
  },
  methods: {
    loadProductTableList() {
      this.productTableList = [
        { id: 1, name: '红玫瑰礼盒（19支）', price: 99.00, stock: 100 },
        { id: 2, name: '白百合束（10支）', price: 69.00, stock: 80 },
        { id: 3, name: '康乃馨花束（20支）', price: 59.00, stock: 60 },
        { id: 4, name: '混搭鲜花礼盒', price: 129.00, stock: 50 },
        { id: 5, name: '蓝色妖姬花束', price: 159.00, stock: 30 },
        { id: 6, name: '向日葵花束', price: 79.00, stock: 70 }
      ];
    },
    addToCart(productId) {
      this.$message.success(`商品${productId}已加入购物车！`);
    }
  }
}
</script>

<style scoped>
.product-container {
  height: 100vh;
}

.el-main {
  padding: 20px;
  background-color: #f5f7fa;
  height: 100%;
  overflow-y: auto;
}

.product-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.product-header h3 {
  font-size: 20px;
  color: #333;
  font-weight: bold;
}
</style>