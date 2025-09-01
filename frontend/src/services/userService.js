import api from './api';

class UserService {
  async getUsers(params = {}) {
    return await api.get('/users', { params });
  }

  async getUser(id) {
    return await api.get(`/users/${id}`);
  }

  async updateUser(id, userData) {
    return await api.put(`/users/${id}`, userData);
  }

  async deleteUser(id) {
    return await api.delete(`/users/${id}`);
  }

  async uploadAvatar(file) {
    const formData = new FormData();
    formData.append('avatar', file);
    return await api.post('/users/avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
  }
}

const userService = new UserService();
export default userService;