import api from './api';

class ProductService {
  async getFeaturedProducts() {
    return await api.get('/products/featured');
  }

  async getProducts(params = {}) {
    return await api.get('/products', { params });
  }

  async getProductById(id) {
    return await api.get(`/products/${id}`);
  }

  async getProduct(id) {
    return await api.get(`/products/${id}`);
  }

  async getSellerProducts(params = {}) {
    return await api.get('/products/seller', { params });
  }

  async createProduct(productData) {
    return await api.post('/products', productData);
  }

  async updateProduct(id, productData) {
    return await api.put(`/products/${id}`, productData);
  }

  async deleteProduct(id) {
    return await api.delete(`/products/${id}`);
  }

  async createReview(productId, reviewData) {
    return await api.post(`/products/${productId}/reviews`, reviewData);
  }

  async getProductReviews(productId) {
    return await api.get(`/products/${productId}/reviews`);
  }

  async getSimilarProducts(productId, category) {
    return await api.get(`/products/similar/${productId}`, { 
      params: { category } 
    });
  }
}

const productService = new ProductService();
export default productService;