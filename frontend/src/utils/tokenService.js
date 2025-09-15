// Service sécurisé pour la gestion des tokens
class TokenService {
  constructor() {
    this.tokenKey = 'auth_token';
    this.userKey = 'user_data';
  }

  // Méthode sécurisée pour stocker le token
  setToken(token) {
    if (!token) return;
    
    try {
      localStorage.setItem('token', token);
      localStorage.setItem(this.tokenKey, token);
    } catch (error) {
      console.error('Erreur lors du stockage du token:', error);
    }
  }

  // Méthode pour récupérer le token
  getToken() {
    try {
      return localStorage.getItem('token') || localStorage.getItem(this.tokenKey);
    } catch (error) {
      console.error('Erreur lors de la récupération du token:', error);
      return null;
    }
  }

  // Méthode pour supprimer le token
  removeToken() {
    try {
      localStorage.removeItem('token');
      localStorage.removeItem(this.tokenKey);
      localStorage.removeItem('user');
      localStorage.removeItem(this.userKey);
    } catch (error) {
      console.error('Erreur lors de la suppression du token:', error);
    }
  }

  // Méthode pour stocker les données utilisateur de manière sécurisée
  setUser(user) {
    if (!user) return;
    
    try {
      // Nettoyer les données sensibles avant stockage
      const sanitizedUser = {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        isVerified: user.isVerified,
        company: user.company
      };
      
      localStorage.setItem('user', JSON.stringify(sanitizedUser));
      localStorage.setItem(this.userKey, JSON.stringify(sanitizedUser));
    } catch (error) {
      console.error('Erreur lors du stockage des données utilisateur:', error);
    }
  }

  // Méthode pour récupérer les données utilisateur
  getUser() {
    try {
      const userData = localStorage.getItem('user') || localStorage.getItem(this.userKey);
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Erreur lors de la récupération des données utilisateur:', error);
      return null;
    }
  }

  // Vérifier si le token est valide (basique)
  isTokenValid() {
    const token = this.getToken();
    if (!token) return false;

    try {
      // Vérification basique de la structure JWT
      const parts = token.split('.');
      if (parts.length !== 3) return false;

      // Décoder le payload pour vérifier l'expiration
      const payload = JSON.parse(atob(parts[1]));
      const currentTime = Math.floor(Date.now() / 1000);
      
      return payload.exp > currentTime;
    } catch (error) {
      console.error('Token invalide:', error);
      return false;
    }
  }

  // Nettoyer toutes les données d'authentification
  clearAll() {
    this.removeToken();
  }
}

export default new TokenService();