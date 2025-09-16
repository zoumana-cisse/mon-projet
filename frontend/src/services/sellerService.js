import api from './api';

class SellerService {
  // Dashboard et statistiques
  async getDashboard() {
    return await api.get('/seller/dashboard');
  }

  async getDashboardStats() {
    return await api.get('/seller/stats');
  }

  // Produits
  async getProducts(params = {}) {
    return await api.get('/seller/products', { params });
  }

  async getProductById(productId) {
    return await api.get(`/seller/products/${productId}`);
  }

  async createProduct(productData) {
    return await api.post('/seller/products', productData);
  }

  async updateProduct(productId, productData) {
    return await api.put(`/seller/products/${productId}`, productData);
  }

  async deleteProduct(productId) {
    return await api.delete(`/seller/products/${productId}`);
  }

  async toggleProductStatus(productId, status) {
    return await api.put(`/seller/products/${productId}`, { 
      isAvailable: status === 'active' 
    });
  }

  // Commandes
  async getOrders(params = {}) {
    return await api.get('/seller/orders', { params });
  }

  async getOrderById(orderId) {
    return await api.get(`/seller/orders/${orderId}`);
  }

  async updateOrderStatus(orderId, status) {
    return await api.put(`/seller/orders/${orderId}/status`, { status });
  }

  // Analytics et rapports
  async getAnalytics(params = {}) {
    return await api.get('/seller/analytics', { params });
  }

  async getSalesReport(params = {}) {
    return await api.get('/seller/reports/sales', { params });
  }

  async getProductStats(productId) {
    return await api.get(`/seller/products/${productId}/stats`);
  }

  // Clients
  async getCustomers(params = {}) {
    return await api.get('/seller/customers', { params });
  }

  // Notifications
  async getNotifications(params = {}) {
    return await api.get('/seller/notifications', { params });
  }

  async markNotificationAsRead(notificationId) {
    return await api.put(`/seller/notifications/${notificationId}/read`);
  }

  // Paramètres du vendeur
  async getSettings() {
    return await api.get('/seller/settings');
  }

  async updateSettings(settingsData) {
    return await api.put('/seller/settings', settingsData);
  }

  // Paiements et retraits
  async getPayouts(params = {}) {
    return await api.get('/seller/payouts', { params });
  }

  async requestPayout(payoutData) {
    return await api.post('/seller/payouts', payoutData);
  }
}

const sellerService = new SellerService();
export default sellerService;