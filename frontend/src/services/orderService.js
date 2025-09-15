import api from './api';

class OrderService {
  async createOrder(orderData) {
    return await api.post('/orders', orderData);
  }

  async getUserOrders(params = {}) {
    return await api.get('/orders', { params });
  }

  async getSellerOrders(params = {}) {
    return await api.get('/orders/seller', { params });
  }

  async getOrderById(orderId) {
    return await api.get(`/orders/${orderId}`);
  }

  async updateOrderStatus(orderId, statusData) {
    return await api.put(`/orders/${orderId}/status`, statusData);
  }

  async processPayment(orderId, paymentData) {
    return await api.post(`/orders/${orderId}/payment`, paymentData);
  }
}

const orderService = new OrderService();
export default orderService;