<!-- Login.vue（登录页面）- 修复存储延迟与跳转问题 -->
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
// 导入用户登录接口（确保文件路径正确）
import { userApi } from '@/api/userApi'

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
    // 处理登录逻辑（优化存储与跳转时机）
    async handleLogin() {
      try {
        // 表单校验
        const valid = await this.$refs.loginFormRef.validate();
        if (!valid) {
          this.$message.error('请完善登录信息！');
          return;
        }

        // 构造登录参数（仅传递用户名和密码，与后端接口一致）
        const loginParams = {
          username: this.loginForm.username,
          password: this.loginForm.password
        };
        // 调用登录接口，获取后端响应（注意：响应是{data: 用户信息}）
        const response = await userApi.userLogin(loginParams);
        console.log("后端返回完整响应：", response);
        // 提取嵌套的data字段，拿到真正的用户信息
        const userInfo = response.data;
        console.log("后端返回用户信息：", userInfo); // 打印日志确认数据

        // 登录成功判断
        if (userInfo && userInfo.username) {
          // 显式构造用户信息，确保字段完整，统一角色为字符串
          const loginUserInfo = {
            id: userInfo.id || '',
            username: userInfo.username,
            role: String(userInfo.role), // 强制转为字符串，避免类型不匹配
            phone: userInfo.phone || '',
            address: userInfo.address || '',
            password: null // 确保密码不泄露
          };

          // 清除旧缓存，强制写入新用户信息
          localStorage.removeItem('user');
          localStorage.setItem('user', JSON.stringify(loginUserInfo));
          console.log("存储到LocalStorage的用户信息：", localStorage.getItem('user'));

          this.$message.success('登录成功！');

          // 延迟200ms跳转，确保LocalStorage写入完成（解决存储延迟问题）
          setTimeout(() => {
            const targetPath = loginUserInfo.role === '1' ? '/admin/user' : '/index';
            this.$router.push(targetPath).catch(err => {
              console.error('路由跳转失败：', err);
              this.$message.error('页面跳转异常，请手动刷新！');
            });
          }, 200);
        } else {
          // 用户名或密码错误
          this.$message.error('用户名或密码错误，请重新输入！');
        }
      } catch (err) {
        // 网络异常或后端服务问题
        console.error('登录请求异常：', err);
        this.$message.error('登录失败，请检查后端服务是否正常运行！');
      }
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