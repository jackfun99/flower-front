<!-- 修改点：新增导航栏组件引入和渲染，其他未变 -->
<template>
  <div id="app">
    <!-- 新增：全局导航栏，所有页面都会显示 -->
    <Navbar />
    <!-- 原有：路由页面容器，渲染具体业务页面 -->
    <router-view></router-view>
  </div>
</template>

<script>
// 新增：导入导航栏组件
import Navbar from './components/Navbar.vue'

export default {
  name: 'App',
  // 新增：注册导航栏组件
  components: {
    Navbar
  }
}
</script>

<style>
/* 原有：全局基础样式，未修改核心样式 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  height: 100vh;
  overflow: hidden;
  font-family: "Microsoft YaHei", sans-serif;
}
</style>