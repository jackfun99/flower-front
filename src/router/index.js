// 修改点：仅修正组件引用路径（App.vue从../views/App.vue改为../App.vue），路由规则未变
import Vue from 'vue'
import VueRouter from 'vue-router'

// 修正路径：App.vue在src根目录，业务页面在src/views/下
import App from '../App.vue'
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

// 原有路由守卫，未修改
router.beforeEach((to, from, next) => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  if (to.meta.requiresAuth) {
    if (user.username) {
      if (user.role === to.meta.role.toString() || to.meta.role === 0) {
        next();
      } else {
        next('/login');
        Vue.prototype.$message.error('无对应权限，禁止访问！');
      }
    } else {
      next('/login');
      Vue.prototype.$message.warning('请先登录！');
    }
  } else {
    next();
  }
})

export default router