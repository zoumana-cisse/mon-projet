import api from './api';

class OrderService {
  async getOrders(params = {}) {
    return await api.get('/orders', { params });
  }

  async getOrder(id) {
    return await api.get(`/orders/${id}`);
  }

  async createOrder(orderData) {
    return await api.post('/orders', orderData);
  }

  async updateOrderStatus(id, status) {
    return await api.put(`/orders/${id}/status`, { status });
  }

  async cancelOrder(id) {
    return await api.put(`/orders/${id}/cancel`);
  }

  async getSellerOrders(params = {}) {
    return await api.get('/orders/seller', { params });
  }
}

const orderService = new OrderService();
export default orderService;