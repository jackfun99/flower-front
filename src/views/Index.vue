<!-- Index.vue（首页组件，展示轮播和热门商品） -->
<template>
  <div class="index-container">
    <!-- 主体内容：保留轮播和热门商品 -->
    <el-main>
      <el-carousel height="400px" autoplay>
        <el-carousel-item label="1">
          <div class="carousel-item">网上花店欢迎您</div>
        </el-carousel-item>
        <el-carousel-item label="2">
          <div class="carousel-item">精选鲜花礼盒</div>
        </el-carousel-item>
        <el-carousel-item label="3">
          <div class="carousel-item">极速配送，新鲜直达</div>
        </el-carousel-item>
      </el-carousel>
      <!-- 热门商品展示 -->
      <div class="product-list" style="margin-top: 30px;">
        <h3>热门鲜花</h3>
        <el-row :gutter="20">
          <el-col :span="6" v-for="(item, index) in productList" :key="index">
            <el-card @click="$router.push('/product')">
              <img :src="item.imgUrl" class="product-img" alt="商品图片">
              <div class="product-info">
                <h4>{{ item.name }}</h4>
                <p class="price">¥{{ item.price }}</p>
                <p class="stock">库存：{{ item.stock }}件</p>
                <el-button type="primary" size="mini" @click.stop="addToCart(item.id)">加入购物车</el-button>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </div>
    </el-main>
  </div>
</template>

<script>
export default {
  name: 'Index',
  data() {
    return {
      productList: []
    }
  },
  mounted() {
    this.loadProductList()
    // 验证登录状态，未登录跳转到登录页
    const user = localStorage.getItem('user')
    if (!user) {
      this.$router.push('/login')
    }
  },
  methods: {
    loadProductList() {
      // 模拟数据，后续可对接后端接口
      this.productList = [
        { id: 1, name: '红玫瑰礼盒', price: 99.00, stock: 100, imgUrl: 'https://placeholder.pics/svg/300x200/Red+Rose' },
        { id: 2, name: '白百合束', price: 69.00, stock: 80, imgUrl: 'https://placeholder.pics/svg/300x200/White+Lily' },
        { id: 3, name: '康乃馨花束', price: 59.00, stock: 60, imgUrl: 'https://placeholder.pics/svg/300x200/Carnation' },
        { id: 4, name: '混搭鲜花礼盒', price: 129.00, stock: 50, imgUrl: 'https://placeholder.pics/svg/300x200/Mixed+Flowers' }
      ]
    },
    addToCart(productId) {
      // 阻止事件冒泡，避免触发卡片的路由跳转
      this.$message.success(`商品${productId}已加入购物车！`)
    }
  }
}
</script>

<style scoped>
.index-container {
  height: 100vh;
  box-sizing: border-box; /* 避免内容溢出 */
}
.el-main {
  padding: 20px;
  height: 100%;
  overflow-y: auto; /* 商品过多时可滚动 */
}
.carousel-item {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 30px;
  color: #fff;
  background-color: #409EFF;
}
.product-img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 4px; /* 优化样式 */
}
.product-info {
  padding: 10px 0;
}
.price {
  color: #f56c6c;
  font-size: 16px;
  margin: 5px 0;
  font-weight: bold;
}
.stock {
  color: #999;
  font-size: 12px;
  margin: 5px 0;
}
.el-card {
  cursor: pointer;
  transition: transform 0.3s ease;
  border: 1px solid #ebeef5; /* 优化边框样式 */
}
.el-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1); /* 优化悬浮阴影 */
}
/* 适配栅格布局，避免超出容器 */
.el-row {
  margin: 0 -10px !important;
}
.el-col {
  padding: 0 10px !important;
  margin-bottom: 20px;
}
</style>