<!-- 修改点：仅修正操作列未使用scope变量的警告，功能和其他样式未变 -->
<template>
  <div class="product-manage-container">
    <el-main>
      <div class="product-header">
        <h3>商品管理</h3>
        <el-button type="primary" icon="el-icon-plus">新增商品</el-button>
      </div>
      <el-table :data="productList" border style="width: 100%; margin-top: 20px;" v-loading="loading">
        <el-table-column prop="id" label="商品ID" align="center"></el-table-column>
        <el-table-column prop="name" label="商品名称" align="center"></el-table-column>
        <el-table-column prop="price" label="商品价格" align="center">
          <template #default="scope">
            ¥{{ scope.row.price.toFixed(2) }}
          </template>
        </el-table-column>
        <el-table-column prop="stock" label="库存数量" align="center"></el-table-column>
        <el-table-column label="操作" align="center">
          <!-- 修改点：删除未使用的scope变量，改为<template #default> -->
          <template #default>
            <el-button type="primary" size="mini">编辑</el-button>
            <el-button type="danger" size="mini">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-main>
  </div>
</template>

<script>
// 未修改：完整保留原有管理员权限验证和商品管理功能
export default {
  name: 'ProductManage',
  data() {
    return {
      productList: [],
      loading: false
    }
  },
  mounted() {
    this.loadProductList();
    this.checkAdminRole();
  },
  methods: {
    loadProductList() {
      this.loading = true;
      setTimeout(() => {
        this.productList = [
          { id: 1, name: '红玫瑰礼盒（19支）', price: 99.00, stock: 100 },
          { id: 2, name: '白百合束（10支）', price: 69.00, stock: 80 },
          { id: 3, name: '康乃馨花束（20支）', price: 59.00, stock: 60 }
        ];
        this.loading = false;
      }, 500);
    },
    checkAdminRole() {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      if (!user.username || user.role !== '1') {
        this.$router.push('/login');
        this.$message.error('无管理员权限，禁止访问！');
      }
    }
  }
}
</script>

<style scoped>
/* 未修改：保留原有样式 */
.product-manage-container {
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