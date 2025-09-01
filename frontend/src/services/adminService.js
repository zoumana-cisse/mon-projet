import api from './api';

class AdminService {
  async getDashboardStats() {
    return await api.get('/admin/stats');
  }

  async getDashboard() {
    return await api.get('/admin/dashboard');
  }

  async getUsers(params = {}) {
    return await api.get('/admin/users', { params });
  }

  async updateUserRole(userId, role) {
    return await api.put(`/admin/users/${userId}/role`, { role });
  }

  async deleteUser(userId) {
    return await api.delete(`/admin/users/${userId}`);
  }

  async getProducts(params = {}) {
    return await api.get('/admin/products', { params });
  }

  async approveProduct(productId) {
    return await api.put(`/admin/products/${productId}/approve`);
  }

  async rejectProduct(productId, reason) {
    return await api.put(`/admin/products/${productId}/reject`, { reason });
  }

  async getOrders(params = {}) {
    return await api.get('/admin/orders', { params });
  }

  async updateOrderStatus(orderId, status) {
    return await api.put(`/admin/orders/${orderId}/status`, { status });
  }
}

const adminService = new AdminService();
export default adminService;