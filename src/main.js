// 修改点：仅修正App.vue引用路径（从./views/App.vue改为./App.vue），其他未变
import Vue from 'vue'
// 修正：App.vue在src根目录，路径改为./App.vue
import App from './App.vue' 
import router from './router'
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'

Vue.use(ElementUI)
Vue.config.productionTip = false

new Vue({
  router,
  render: h => h(App)
}).$mount('#app')