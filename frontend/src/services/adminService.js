import api from './api';

class AdminService {
  // Dashboard
  async getDashboard() {
    return await api.get('/admin/dashboard');
  }

  async getDashboardStats() {
    return await api.get('/admin/dashboard');
  }

  // Users management
  async getUsers(params = {}) {
    return await api.get('/admin/users', { params });
  }

  async getUser(id) {
    return await api.get(`/admin/users/${id}`);
  }

  async createUser(userData) {
    return await api.post('/admin/users', userData);
  }

  async updateUser(id, userData) {
    return await api.put(`/admin/users/${id}`, userData);
  }

  async updateUserRole(id, role) {
    return await api.put(`/admin/users/${id}/role`, { role });
  }

  async suspendUser(id, reason, duration) {
    return await api.put(`/admin/users/${id}/suspend`, { reason, duration });
  }

  async reactivateUser(id) {
    return await api.put(`/admin/users/${id}/reactivate`);
  }

  async deleteUser(id) {
    return await api.delete(`/admin/users/${id}`);
  }

  // Products management
  async getProducts(params = {}) {
    return await api.get('/admin/products', { params });
  }

  async approveProduct(id) {
    return await api.put(`/admin/products/${id}/approve`);
  }

  // Orders management
  async getOrders(params = {}) {
    return await api.get('/admin/orders', { params });
  }

  async getOrder(id) {
    return await api.get(`/admin/orders/${id}`);
  }

  async refuseOrder(id, reason) {
    return await api.put(`/admin/orders/${id}/refuse`, { reason });
  }

  // Disputes management
  async createDispute(disputeData) {
    return await api.post('/admin/disputes', disputeData);
  }

  async resolveDispute(orderId, resolution) {
    return await api.put(`/admin/disputes/${orderId}/resolve`, resolution);
  }

  // Billing and invoicing
  async generateInvoice(orderId) {
    return await api.get(`/admin/orders/${orderId}/invoice`);
  }

  // Settings management
  async getSettings() {
    return await api.get('/admin/settings');
  }

  async updateSettings(settings) {
    return await api.put('/admin/settings', settings);
  }

  // Analytics and reports
  async getSalesReport(params = {}) {
    return await api.get('/admin/analytics/sales', { params });
  }

  async getUserAnalytics(params = {}) {
    return await api.get('/admin/analytics/users', { params });
  }

  async getProductAnalytics(params = {}) {
    return await api.get('/admin/analytics/products', { params });
  }

  // Security and monitoring
  async getSecurityLogs(params = {}) {
    return await api.get('/admin/security/logs', { params });
  }

  async getSystemHealth() {
    return await api.get('/admin/system/health');
  }

  async getSystemStats() {
    return await api.get('/admin/system/stats');
  }

  // Notifications
  async getNotifications() {
    return await api.get('/admin/notifications');
  }

  async markNotificationAsRead(id) {
    return await api.put(`/admin/notifications/${id}/read`);
  }

  async sendNotification(notificationData) {
    return await api.post('/admin/notifications', notificationData);
  }

  // System maintenance
  async clearCache() {
    return await api.post('/admin/system/clear-cache');
  }

  async backupDatabase() {
    return await api.post('/admin/system/backup');
  }
}

const adminService = new AdminService();
export default adminService;