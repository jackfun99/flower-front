<!-- ShoppingCart.vue（我的购物车页面） -->
<template>
  <div class="cart-container">
    <el-main>
      <h3 class="cart-title">我的购物车</h3>
      <el-table :data="cartList" border style="width: 100%; margin-top: 20px;" v-loading="loading">
        <el-table-column prop="id" label="商品ID" align="center"></el-table-column>
        <el-table-column prop="name" label="商品名称" align="center"></el-table-column>
        <el-table-column prop="price" label="商品单价" align="center">
          <template #default="scope">
            ¥{{ scope.row.price.toFixed(2) }}
          </template>
        </el-table-column>
        <el-table-column prop="num" label="购买数量" align="center">
          <template #default="scope">
            <el-input-number 
              v-model="scope.row.num" 
              :min="1" 
              :max="scope.row.stock"
              @change="updateCartTotal"
            ></el-input-number>
          </template>
        </el-table-column>
        <el-table-column prop="totalPrice" label="商品总价" align="center">
          <template #default="scope">
            ¥{{ (scope.row.price * scope.row.num).toFixed(2) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <el-button type="danger" size="mini" @click="deleteCartItem(scope.index)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="cart-footer" style="margin-top: 20px; text-align: right;">
        <p class="total-price">总计：¥{{ cartTotal.toFixed(2) }}</p>
        <el-button type="primary" @click="toOrder">去结算</el-button>
      </div>
    </el-main>
  </div>
</template>

<script>
export default {
  name: 'ShoppingCart',
  data() {
    return {
      cartList: [],
      loading: false,
      cartTotal: 0
    }
  },
  mounted() {
    this.loadCartList();
    // 验证登录状态
    if (!localStorage.getItem('user')) {
      this.$router.push('/login');
      this.$message.warning('请先登录！');
    }
  },
  methods: {
    loadCartList() {
      this.loading = true;
      setTimeout(() => {
        this.cartList = [
          { id: 1, name: '红玫瑰礼盒（19支）', price: 99.00, stock: 100, num: 1 },
          { id: 2, name: '白百合束（10支）', price: 69.00, stock: 80, num: 2 }
        ];
        this.updateCartTotal();
        this.loading = false;
      }, 500);
    },
    updateCartTotal() {
      this.cartTotal = this.cartList.reduce((total, item) => {
        return total + item.price * item.num;
      }, 0);
    },
    deleteCartItem(index) {
      this.cartList.splice(index, 1);
      this.updateCartTotal();
      this.$message.success('删除成功！');
    },
    toOrder() {
      if (this.cartList.length === 0) {
        this.$message.warning('购物车为空，无法结算！');
        return;
      }
      this.$router.push('/order');
    }
  }
}
</script>

<style scoped>
.cart-container {
  height: 100vh;
}

.el-main {
  padding: 20px;
  background-color: #f5f7fa;
  height: 100%;
  overflow-y: auto;
}

.cart-title {
  font-size: 20px;
  color: #333;
  font-weight: bold;
}

.cart-footer .total-price {
  font-size: 18px;
  color: #f56c6c;
  font-weight: bold;
  margin-bottom: 10px;
}
</style>