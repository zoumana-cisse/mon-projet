// Test de connexion simple
const axios = require('axios');

const testConnection = async () => {
  const ports = [5000, 5002, 3001];
  
  for (const port of ports) {
    try {
      console.log(`🔍 Test du port ${port}...`);
      const response = await axios.get(`http://localhost:${port}/api/health`, { timeout: 2000 });
      console.log(`✅ Port ${port} fonctionne:`, response.data);
      
      // Test de connexion
      try {
        const loginResponse = await axios.post(`http://localhost:${port}/api/auth/login`, {
          email: 'user@africa-export.com',
          password: 'User123!'
        });
        console.log(`✅ Connexion réussie sur le port ${port}:`, loginResponse.data);
      } catch (loginError) {
        console.log(`❌ Connexion échouée sur le port ${port}:`, loginError.response?.data || loginError.message);
      }
      
    } catch (error) {
      console.log(`❌ Port ${port} non accessible:`, error.message);
    }
  }
};

testConnection();