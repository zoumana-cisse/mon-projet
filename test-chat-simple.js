const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function testChatSimple() {
  console.log('🧪 Test simple du chat...\n');

  try {
    // Test de base du serveur
    console.log('1. Test du serveur...');
    const healthResponse = await axios.get(`${BASE_URL.replace('/api', '')}/api/health`);
    console.log('✅ Serveur actif:', healthResponse.data.status);

    // Test des routes de messages
    console.log('2. Test des routes de messages (sans auth)...');
    try {
      await axios.get(`${BASE_URL}/messages/conversations`);
    } catch (error) {
      if (error.response?.status === 401) {
        console.log('✅ Route protégée correctement (401 Unauthorized)');
      } else {
        console.log('⚠️ Erreur inattendue:', error.response?.status);
      }
    }

    // Créer un utilisateur de test
    console.log('3. Création d\'un utilisateur de test...');
    let userToken, userId;
    
    try {
      const userResponse = await axios.post(`${BASE_URL}/auth/register`, {
        email: 'test-chat@example.com',
        password: 'password123',
        firstName: 'Test',
        lastName: 'User',
        role: 'user'
      });
      userToken = userResponse.data.data.token;
      userId = userResponse.data.data.user.id;
      console.log('✅ Utilisateur créé:', userResponse.data.data.user.firstName);
    } catch (error) {
      if (error.response?.status === 400) {
        // Utilisateur existe, se connecter
        const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
          email: 'test-chat@example.com',
          password: 'password123'
        });
        userToken = loginResponse.data.data.token;
        userId = loginResponse.data.data.user.id;
        console.log('✅ Utilisateur connecté:', loginResponse.data.data.user.firstName);
      } else {
        throw error;
      }
    }

    // Test avec authentification
    console.log('4. Test des conversations avec auth...');
    const conversationsResponse = await axios.get(
      `${BASE_URL}/messages/conversations`,
      { headers: { Authorization: `Bearer ${userToken}` } }
    );
    console.log('✅ Conversations récupérées:', conversationsResponse.data.data?.length || 0);

    console.log('\n🎉 Tests de base réussis !');
    console.log('📋 Informations de test:');
    console.log('- Email:', 'test-chat@example.com');
    console.log('- Password:', 'password123');
    console.log('- Token:', userToken ? 'Disponible' : 'Manquant');

  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
    if (error.code === 'ECONNREFUSED') {
      console.log('💡 Démarrez le serveur avec: cd backend && npm start');
    }
  }
}

testChatSimple();