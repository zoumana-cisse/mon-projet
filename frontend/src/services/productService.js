import api from './api';

class ProductService {
  async getAllProducts(params = {}) {
    try {
      return await api.get('/products', { params });
    } catch (error) {
      console.error('Erreur getAllProducts:', error);
      throw error;
    }
  }

  async getProductById(productId) {
    try {
      return await api.get(`/products/${productId}`);
    } catch (error) {
      console.error('Erreur getProductById:', error);
      throw error;
    }
  }

  async getSellerProducts(params = {}) {
    try {
      return await api.get('/seller/products', { params });
    } catch (error) {
      console.error('Erreur getSellerProducts:', error);
      throw error;
    }
  }

  async createProduct(productData) {
    return await api.post('/products', productData);
  }

  async updateProduct(productId, productData) {
    return await api.put(`/seller/products/${productId}`, productData);
  }

  async deleteProduct(productId) {
    return await api.delete(`/seller/products/${productId}`);
  }

  async toggleProductStatus(productId, status) {
    return await api.put(`/seller/products/${productId}`, { 
      status: status === 'active' ? 'inactive' : 'active' 
    });
  }

  async updateStock(productId, stock) {
    return await api.put(`/seller/products/${productId}`, { stock });
  }

  async getFeaturedProducts() {
    return await api.get('/products/featured');
  }

  async getCategories() {
    return await api.get('/products/categories');
  }

  async addReview(productId, reviewData) {
    return await api.post(`/products/${productId}/reviews`, reviewData);
  }
}

const productService = new ProductService();
export default productService;