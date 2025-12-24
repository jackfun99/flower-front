<!-- SelfOrder.vue（我的订单页面） -->
<template>
  <div class="order-container">
    <el-main>
      <h3 class="order-title">我的订单</h3>
      <el-table :data="orderList" border style="width: 100%; margin-top: 20px;" v-loading="loading">
        <el-table-column prop="orderNo" label="订单编号" align="center"></el-table-column>
        <el-table-column prop="productName" label="商品名称" align="center"></el-table-column>
        <el-table-column prop="price" label="订单金额" align="center">
          <template #default="scope">
            ¥{{ scope.row.price.toFixed(2) }}
          </template>
        </el-table-column>
        <el-table-column prop="status" label="订单状态" align="center">
          <template #default="scope">
            <el-tag :type="scope.row.status === '已支付' ? 'success' : 'warning'">
              {{ scope.row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" align="center"></el-table-column>
        <el-table-column label="操作" align="center">
          <template #default="scope">
            <el-button type="primary" size="mini" @click="viewOrderDetail(scope.row.orderNo)">查看详情</el-button>
            <el-button 
              v-if="scope.row.status === '未支付'" 
              type="success" 
              size="mini"
              @click="payOrder(scope.row.orderNo)"
            >
              去支付
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-main>
  </div>
</template>

<script>
export default {
  name: 'SelfOrder',
  data() {
    return {
      orderList: [],
      loading: false
    }
  },
  mounted() {
    this.loadOrderList();
    // 验证登录状态
    if (!localStorage.getItem('user')) {
      this.$router.push('/login');
      this.$message.warning('请先登录！');
    }
  },
  methods: {
    loadOrderList() {
      this.loading = true;
      setTimeout(() => {
        this.orderList = [
          { 
            orderNo: 'ORDER20251224001', 
            productName: '红玫瑰礼盒（19支）', 
            price: 99.00, 
            status: '已支付', 
            createTime: '2025-12-24 10:00:00' 
          },
          { 
            orderNo: 'ORDER20251224002', 
            productName: '白百合束（10支）', 
            price: 138.00, 
            status: '未支付', 
            createTime: '2025-12-24 15:30:00' 
          }
        ];
        this.loading = false;
      }, 500);
    },
    viewOrderDetail(orderNo) {
      this.$message.info(`查看订单${orderNo}详情`);
    },
    payOrder(orderNo) {
      this.$message.success(`订单${orderNo}支付成功！`);
      // 更新订单状态
      this.orderList.forEach(item => {
        if (item.orderNo === orderNo) {
          item.status = '已支付';
        }
      });
    }
  }
}
</script>

<style scoped>
.order-container {
  height: 100vh;
}

.el-main {
  padding: 20px;
  background-color: #f5f7fa;
  height: 100%;
  overflow-y: auto;
}

.order-title {
  font-size: 20px;
  color: #333;
  font-weight: bold;
}
</style>