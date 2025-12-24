<!-- 全新新增：全局导航栏组件，实现页面跳转和权限控制 -->
<template>
  <div class="navbar-container">
    <el-menu
      default-active="1"
      class="el-menu-demo"
      mode="horizontal"
      background-color="#409EFF"
      text-color="#fff"
      active-text-color="#ffd04b"
    >
      <!-- 首页：对应路由/index -->
      <el-menu-item index="1">
        <router-link to="/index" class="nav-link">首页</router-link>
      </el-menu-item>
      <!-- 商品列表：对应路由/product -->
      <el-menu-item index="2">
        <router-link to="/product" class="nav-link">商品列表</router-link>
      </el-menu-item>
      <!-- 购物车：对应路由/cart -->
      <el-menu-item index="3">
        <router-link to="/cart" class="nav-link">我的购物车</router-link>
      </el-menu-item>
      <!-- 我的订单：对应路由/order -->
      <el-menu-item index="4">
        <router-link to="/order" class="nav-link">我的订单</router-link>
      </el-menu-item>
      <!-- 管理员中心：仅管理员可见，对应管理员路由 -->
      <el-submenu index="5" v-if="isAdmin">
        <template slot="title">管理员中心</template>
        <el-menu-item index="5-1">
          <router-link to="/admin/user" class="nav-link">用户管理</router-link>
        </el-menu-item>
        <el-menu-item index="5-2">
          <router-link to="/admin/product" class="nav-link">商品管理</router-link>
        </el-menu-item>
      </el-submenu>
      <!-- 退出登录 -->
      <el-menu-item index="6" style="margin-left: auto;" @click="logout">
        <i class="el-icon-switch-button"></i>
        <span slot="title">退出登录</span>
      </el-menu-item>
    </el-menu>
  </div>
</template>

<script>
export default {
  name: 'Navbar',
  data() {
    return {
      isAdmin: false
    }
  },
  mounted() {
    // 判断是否为管理员，控制导航显示
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.isAdmin = user.role === '1';
  },
  methods: {
    logout() {
      this.$confirm('确定要退出登录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'info'
      }).then(() => {
        localStorage.removeItem('user');
        this.$router.push('/login');
        this.$message.success('退出登录成功！');
      }).catch(() => {
        this.$message.info('已取消退出登录');
      });
    }
  }
}
</script>

<style scoped>
.navbar-container {
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 999;
}

.nav-link {
  color: inherit;
  text-decoration: none;
  display: block;
  width: 100%;
  height: 100%;
}

/* 避免页面内容被导航栏遮挡 */
body {
  padding-top: 60px;
}
</style>