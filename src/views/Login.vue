<!-- Login.vue（登录页面） -->
<template>
  <div class="login-container">
    <el-card class="login-card">
      <h2 class="login-title">订购系统登录</h2>
      <el-form 
        ref="loginFormRef" 
        :model="loginForm" 
        :rules="loginRules" 
        label-width="80px"
        class="login-form"
      >
        <el-form-item label="用户名" prop="username">
          <el-input 
            v-model="loginForm.username" 
            placeholder="请输入用户名"
            prefix-icon="el-icon-user"
          ></el-input>
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input 
            v-model="loginForm.password" 
            type="password" 
            placeholder="请输入密码"
            prefix-icon="el-icon-lock"
          ></el-input>
        </el-form-item>
        <el-form-item label="用户类型" prop="role">
          <el-select v-model="loginForm.role" placeholder="请选择用户类型">
            <el-option label="普通用户" value="0"></el-option>
            <el-option label="管理员" value="1"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item class="login-btn-item">
          <el-button type="primary" @click="handleLogin" class="login-btn">登录</el-button>
          <el-button @click="resetLoginForm">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script>
export default {
  name: 'Login',
  data() {
    return {
      // 登录表单数据
      loginForm: {
        username: '',
        password: '',
        role: ''
      },
      // 登录表单校验规则
      loginRules: {
        username: [
          { required: true, message: '请输入用户名', trigger: 'blur' },
          { min: 2, max: 10, message: '用户名长度在2到10个字符之间', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
          { min: 6, max: 16, message: '密码长度在6到16个字符之间', trigger: 'blur' }
        ],
        role: [
          { required: true, message: '请选择用户类型', trigger: 'change' }
        ]
      }
    }
  },
  methods: {
    // 处理登录逻辑
    handleLogin() {
      this.$refs.loginFormRef.validate((valid) => {
        if (valid) {
          // 模拟登录成功（后续可对接后端接口）
          const userInfo = {
            username: this.loginForm.username,
            role: this.loginForm.role
          };
          // 将用户信息存储到本地存储
          localStorage.setItem('user', JSON.stringify(userInfo));
          this.$message.success('登录成功！');
          // 根据用户类型跳转对应页面
          if (this.loginForm.role === '1') {
            // 管理员跳转到用户管理页
            this.$router.push('/admin/user');
          } else {
            // 普通用户跳转到首页
            this.$router.push('/index');
          }
        } else {
          this.$message.error('请完善登录信息！');
          return false;
        }
      });
    },
    // 重置登录表单
    resetLoginForm() {
      this.$refs.loginFormRef.resetFields();
    }
  }
}
</script>

<style scoped>
/* 登录页面容器 */
.login-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f5f7fa;
}

/* 登录卡片样式 */
.login-card {
  width: 450px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

/* 登录标题样式 */
.login-title {
  text-align: center;
  font-size: 24px;
  color: #333;
  margin-bottom: 20px;
  font-weight: bold;
}

/* 登录表单样式 */
.login-form {
  margin-top: 10px;
}

/* 登录按钮区域样式 */
.login-btn-item {
  display: flex;
  justify-content: center;
  margin-top: 10px;
}

.login-btn {
  width: 120px;
  margin-right: 20px;
}
</style>