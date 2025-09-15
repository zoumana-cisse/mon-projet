const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testAdminAccess() {
  try {
    console.log('🔐 Test de connexion admin...');
    
    // Connexion admin
    const loginResponse = await axios.post(`${API_URL}/auth/login`, {
      email: 'admin@africa-export.com',
      password: 'Admin123!'
    });

    if (!loginResponse.data.success) {
      console.log('❌ Échec de connexion admin');
      return;
    }

    const token = loginResponse.data.data.token;
    console.log('✅ Connexion admin réussie');

    // Test accès dashboard admin
    const dashboardResponse = await axios.get(`${API_URL}/admin/dashboard`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    console.log('✅ Accès dashboard admin réussi');
    console.log('📊 Statistiques:', dashboardResponse.data.data);

    // Test accès utilisateurs
    const usersResponse = await axios.get(`${API_URL}/admin/users`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    console.log('✅ Accès gestion utilisateurs réussi');
    console.log(`👥 ${usersResponse.data.data.length} utilisateurs trouvés`);

    // Test accès produits
    const productsResponse = await axios.get(`${API_URL}/admin/products`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    console.log('✅ Accès gestion produits réussi');
    console.log(`📦 ${productsResponse.data.data.length} produits trouvés`);

  } catch (error) {
    console.error('❌ Erreur:', error.response?.data?.message || error.message);
  }
}

testAdminAccess();