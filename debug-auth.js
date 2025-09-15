const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

async function debugAuth() {
  try {
    console.log('🔍 Debug de l\'authentification...\n');

    // Test de connexion simple
    const loginData = {
      email: 'jean.vendeur@test.com',
      password: 'password123'
    };

    console.log('1. Tentative de connexion...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, loginData);
    
    console.log('✅ Connexion réussie');
    console.log('Réponse complète:', JSON.stringify(loginResponse.data, null, 2));
    
    const token = loginResponse.data.data?.token || loginResponse.data.token;
    console.log('Token reçu:', token ? 'Oui' : 'Non');
    console.log('Longueur du token:', token?.length || 0);
    
    // Test direct avec le token
    console.log('\n2. Test du token...');
    console.log('Headers envoyés:', {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
    
    const profileResponse = await axios.get(`${API_BASE_URL}/auth/profile`, {
      headers: { 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    console.log('✅ Token valide');
    console.log('Utilisateur:', profileResponse.data.user);

  } catch (error) {
    console.error('❌ Erreur détaillée:');
    console.error('Status:', error.response?.status);
    console.error('Data:', error.response?.data);
    console.error('Headers:', error.response?.headers);
    
    if (error.config) {
      console.error('Config de la requête:');
      console.error('URL:', error.config.url);
      console.error('Headers:', error.config.headers);
    }
  }
}

debugAuth();