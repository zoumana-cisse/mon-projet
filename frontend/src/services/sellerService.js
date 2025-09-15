import api from './api';

class SellerService {
  // Dashboard
  async getDashboardStats() {
    return await api.get('/seller/dashboard');
  }

  // Products management
  async getProducts(params = {}) {
    return await api.get('/seller/products', { params });
  }

  async getProduct(id) {
    return await api.get(`/seller/products/${id}`);
  }

  async createProduct(productData) {
    return await api.post('/seller/products', productData);
  }

  async updateProduct(id, productData) {
    return await api.put(`/seller/products/${id}`, productData);
  }

  async deleteProduct(id) {
    return await api.delete(`/seller/products/${id}`);
  }

  async uploadProductImage(productId, imageData) {
    return await api.post(`/seller/products/${productId}/images`, imageData);
  }

  // Orders management
  async getOrders(params = {}) {
    return await api.get('/seller/orders', { params });
  }

  async getOrder(id) {
    return await api.get(`/seller/orders/${id}`);
  }

  async updateOrderStatus(id, status) {
    return await api.put(`/seller/orders/${id}/status`, { status });
  }

  // Analytics
  async getAnalytics(params = {}) {
    return await api.get('/seller/analytics', { params });
  }

  async getSalesReport(params = {}) {
    return await api.get('/seller/analytics/sales', { params });
  }

  async getProductPerformance(params = {}) {
    return await api.get('/seller/analytics/products', { params });
  }

  // Profile management
  async getProfile() {
    return await api.get('/seller/profile');
  }

  async updateProfile(profileData) {
    return await api.put('/seller/profile', profileData);
  }

  async updateBusinessInfo(businessData) {
    return await api.put('/seller/business', businessData);
  }

  // Notifications
  async getNotifications() {
    return await api.get('/seller/notifications');
  }

  async markNotificationAsRead(id) {
    return await api.put(`/seller/notifications/${id}/read`);
  }

  // Support
  async getSupportTickets() {
    return await api.get('/seller/support');
  }

  async createSupportTicket(ticketData) {
    return await api.post('/seller/support', ticketData);
  }

  // Settings
  async getSettings() {
    return await api.get('/seller/settings');
  }

  async updateSettings(settings) {
    return await api.put('/seller/settings', settings);
  }

  // Inventory management
  async getInventory(params = {}) {
    return await api.get('/seller/inventory', { params });
  }

  async updateInventory(productId, inventoryData) {
    return await api.put(`/seller/inventory/${productId}`, inventoryData);
  }

  // Commission and earnings
  async getEarnings(params = {}) {
    return await api.get('/seller/earnings', { params });
  }

  async getCommissionHistory(params = {}) {
    return await api.get('/seller/commission', { params });
  }

  // Bank account management
  async getBankAccounts() {
    return await api.get('/seller/bank-accounts');
  }

  async addBankAccount(accountData) {
    return await api.post('/seller/bank-accounts', accountData);
  }

  async updateBankAccount(id, accountData) {
    return await api.put(`/seller/bank-accounts/${id}`, accountData);
  }

  async deleteBankAccount(id) {
    return await api.delete(`/seller/bank-accounts/${id}`);
  }
}

const sellerService = new SellerService();
export default sellerService;





