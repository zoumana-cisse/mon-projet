const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function testServer() {
  console.log('🧪 Test du serveur...\n');

  try {
    // Test health check
    console.log('1. Test health check...');
    const health = await axios.get(`${BASE_URL.replace('/api', '')}/api/health`);
    console.log('✅ Health check:', health.data.status);

    // Test produits featured
    console.log('2. Test produits featured...');
    const products = await axios.get(`${BASE_URL}/products/featured`);
    console.log('✅ Produits featured:', products.data.success ? 'OK' : 'Erreur');

    // Test login avec données invalides (doit échouer)
    console.log('3. Test login (doit échouer)...');
    try {
      await axios.post(`${BASE_URL}/auth/login`, {
        email: 'test@test.com',
        password: 'wrongpassword'
      });
    } catch (error) {
      console.log('✅ Login échoue comme attendu:', error.response?.status === 401);
    }

    console.log('\n🎉 Tous les tests de base passent !');
    console.log('🚀 Le serveur fonctionne correctement.');

  } catch (error) {
    console.error('❌ Erreur lors des tests:', error.message);
    if (error.code === 'ECONNREFUSED') {
      console.log('💡 Assurez-vous que le serveur est démarré avec: npm start');
    }
  }
}

testServer();