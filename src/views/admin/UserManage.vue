<!-- 修改点：仅修正操作列未使用scope变量的警告，功能和其他样式未变 -->
<template>
  <div class="user-manage-container">
    <el-main>
      <div class="user-header">
        <h3>用户管理</h3>
        <el-button type="primary" icon="el-icon-plus">新增用户</el-button>
      </div>
      <el-table :data="userList" border style="width: 100%; margin-top: 20px;" v-loading="loading">
        <el-table-column prop="id" label="用户ID" align="center"></el-table-column>
        <el-table-column prop="username" label="用户名" align="center"></el-table-column>
        <el-table-column prop="role" label="用户角色" align="center">
          <template #default="scope">
            <el-tag :type="scope.row.role === '1' ? 'danger' : 'success'">
              {{ scope.row.role === '1' ? '管理员' : '普通用户' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" align="center"></el-table-column>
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
// 未修改：完整保留原有管理员权限验证和用户列表功能
export default {
  name: 'UserManage',
  data() {
    return {
      userList: [],
      loading: false
    }
  },
  mounted() {
    this.loadUserList();
    this.checkAdminRole();
  },
  methods: {
    loadUserList() {
      this.loading = true;
      setTimeout(() => {
        this.userList = [
          { id: 1, username: 'admin', role: '1', createTime: '2025-12-01 00:00:00' },
          { id: 2, username: 'user1', role: '0', createTime: '2025-12-05 10:00:00' },
          { id: 3, username: 'user2', role: '0', createTime: '2025-12-10 15:00:00' }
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
.user-manage-container {
  height: 100vh;
}

.el-main {
  padding: 20px;
  background-color: #f5f7fa;
  height: 100%;
  overflow-y: auto;
}

.user-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.user-header h3 {
  font-size: 20px;
  color: #333;
  font-weight: bold;
}
</style>