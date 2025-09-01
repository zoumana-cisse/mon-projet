import api from './api';

class AuthService {
  // Connexion
  async login(credentials) {
    return await api.post('/auth/login', credentials);
  }

  // Inscription
  async register(userData) {
    return await api.post('/auth/register', userData);
  }

  // Déconnexion
  async logout() {
    return await api.post('/auth/logout');
  }

  // Obtenir le profil utilisateur
  async getProfile() {
    return await api.get('/auth/profile');
  }

  // Mettre à jour le profil
  async updateProfile(profileData) {
    return await api.put('/auth/profile', profileData);
  }

  // Changer le mot de passe
  async changePassword(passwordData) {
    return await api.post('/auth/change-password', passwordData);
  }

  // Demande de réinitialisation de mot de passe
  async forgotPassword(email) {
    return await api.post('/auth/forgot-password', { email });
  }

  // Réinitialisation de mot de passe
  async resetPassword(resetData) {
    return await api.post('/auth/reset-password', resetData);
  }

  // Vérification d'email
  async verifyEmail(token) {
    return await api.get(`/auth/verify-email/${token}`);
  }

  // Vérifier si l'utilisateur est authentifié
  isAuthenticated() {
    const token = localStorage.getItem('token');
    return !!token;
  }

  // Obtenir le token
  getToken() {
    return localStorage.getItem('token');
  }

  // Définir le token
  setToken(token) {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }

  // Nettoyer l'authentification
  clearAuth() {
    localStorage.removeItem('token');
  }
}

const authService = new AuthService();
export default authService; 