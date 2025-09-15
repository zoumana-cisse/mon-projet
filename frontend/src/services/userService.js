import api from './api';

class UserService {
  async getUsers(params = {}) {
    return await api.get('/users', { params });
  }

  async getUser(id) {
    return await api.get(`/users/${id}`);
  }

  async updateProfile(userData) {
    // Met à jour le profil de l'utilisateur actuellement authentifié.
    // Le backend identifie l'utilisateur grâce au token JWT.
    return await api.put('/users/profile', userData);
  }

  async updateUser(id, userData) {
    // Met à jour un utilisateur spécifique (pour les admins).
    return await api.put(`/users/${id}`, userData);
  }

  async deleteUser(id) {
    return await api.delete(`/users/${id}`);
  }

  async uploadAvatar(formData) {
    return await api.post('/users/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  }

  async requestSellerRole() {
    return await api.post('/users/request-seller');
  }

  async getDashboard() {
    return await api.get('/users/dashboard');
  }

  async getSellerDashboard() {
    return await api.get('/users/seller/dashboard');
  }

  async getSpendingByCategory() {
    return await api.get('/users/stats/spending-by-category');
  }
}

const userService = new UserService();
export default userService;