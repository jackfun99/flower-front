// router/index.js - 优化路由守卫，添加详细日志排查
import Vue from 'vue'
import VueRouter from 'vue-router'

// 导入业务页面组件（删除冗余App.vue导入）
import Login from '../views/Login.vue'
import Index from '../views/Index.vue'
import Product from '../views/ProductList.vue'
import ShoppingCart from '../views/ShopCart.vue'
import SelfOrder from '../views/ShopOrder.vue'
import UserManage from '../views/admin/UserManage.vue'
import ProductManage from '../views/admin/ProductManage.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/index',
    name: 'Index',
    component: Index,
    meta: { requiresAuth: true, role: 0 }
  },
  {
    path: '/product',
    name: 'Product',
    component: Product,
    meta: { requiresAuth: true, role: 0 }
  },
  {
    path: '/cart',
    name: 'ShoppingCart',
    component: ShoppingCart,
    meta: { requiresAuth: true, role: 0 }
  },
  {
    path: '/order',
    name: 'SelfOrder',
    component: SelfOrder,
    meta: { requiresAuth: true, role: 0 }
  },
  {
    path: '/admin/user',
    name: 'UserManage',
    component: UserManage,
    meta: { requiresAuth: true, role: 1 }
  },
  {
    path: '/admin/product',
    name: 'ProductManage',
    component: ProductManage,
    meta: { requiresAuth: true, role: 1 }
  },
  {
    path: '*',
    redirect: '/login'
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

// 优化路由守卫，添加详细日志，确保权限判断准确
router.beforeEach((to, from, next) => {
  // 安全解析LocalStorage中的用户信息，避免解析异常
  let user = {};
  try {
    const userStr = localStorage.getItem('user');
    // 排除空值、undefined、null等无效数据
    if (userStr && userStr !== 'undefined' && userStr !== 'null' && userStr.trim() !== '') {
      user = JSON.parse(userStr);
    }
  } catch (e) {
    console.error('解析用户信息失败：', e);
    user = {}; // 解析失败时重置为空对象
  }

  // 打印详细校验日志，方便排查问题
  console.log("===== 路由守卫校验详情 =====");
  console.log("当前页面：", from.path);
  console.log("目标页面：", to.path);
  console.log("目标页面是否需要权限：", to.meta.requiresAuth);
  console.log("解析后的用户信息：", user);
  console.log("用户是否已登录（username是否有效）：", !!user.username);
  console.log("用户角色：", user.role);
  console.log("目标页面要求角色：", to.meta.role);

  // 统一角色类型为字符串，避免类型不匹配问题
  const userRole = String(user.role || '');
  const targetRole = String(to.meta.role || '');

  // 权限校验逻辑
  if (to.meta.requiresAuth) {
    // 已登录（存在有效用户名）
    if (user.username) {
      // 权限匹配规则：
      // 1. 管理员（role="1"）可访问所有需要权限的页面
      // 2. 普通用户（role="0"）仅可访问普通用户页面（targetRole="0"）
      if (userRole === "1" || (userRole === "0" && targetRole === "0")) {
        console.log("✅ 权限校验通过，正常放行");
        next();
      } else {
        console.log("❌ 角色不匹配，无访问权限，跳回登录页");
        next('/login');
        if (Vue.prototype.$message) {
          Vue.prototype.$message.error('无对应权限，禁止访问！');
        }
      }
    } else {
      // 未登录，跳回登录页并提示
      console.log("❌ 未检测到有效登录信息，跳回登录页");
      next('/login');
      if (Vue.prototype.$message) {
        Vue.prototype.$message.warning('请先登录后再访问！');
      }
    }
  } else {
    // 无需权限的页面（如登录页），直接放行
    console.log("✅ 目标页面无需权限，直接放行");
    next();
  }
})

export default router