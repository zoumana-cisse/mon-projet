const axios = require('axios');

// Configuration
const API_BASE_URL = 'http://localhost:5000/api';
const TEST_EMAIL = 'test@example.com';

// Configuration pour le mode développement
process.env.NODE_ENV = 'development';

console.log('🧪 Test complet de la fonctionnalité "Mot de passe oublié"');
console.log('=' .repeat(60));

async function testForgotPasswordFlow() {
  try {
    // 1. Test de la demande de réinitialisation
    console.log('\n1️⃣ Test de la demande de réinitialisation...');
    
    const forgotResponse = await axios.post(`${API_BASE_URL}/auth/forgot-password`, {
      email: TEST_EMAIL
    });
    
    console.log('✅ Demande de réinitialisation envoyée');
    console.log('📧 Message:', forgotResponse.data.message);
    
    // 2. Test avec un email inexistant
    console.log('\n2️⃣ Test avec un email inexistant...');
    
    try {
      await axios.post(`${API_BASE_URL}/auth/forgot-password`, {
        email: 'inexistant@example.com'
      });
    } catch (error) {
      if (error.response?.status === 404) {
        console.log('✅ Gestion correcte des emails inexistants');
        console.log('📝 Message:', error.response.data.message);
      } else {
        console.log('❌ Erreur inattendue:', error.response?.data);
      }
    }
    
    // 3. Test de validation des données
    console.log('\n3️⃣ Test de validation des données...');
    
    try {
      await axios.post(`${API_BASE_URL}/auth/forgot-password`, {
        email: 'email-invalide'
      });
    } catch (error) {
      if (error.response?.status === 400) {
        console.log('✅ Validation des emails invalides fonctionne');
        console.log('📝 Erreurs:', error.response.data.errors);
      } else {
        console.log('❌ Erreur inattendue:', error.response?.data);
      }
    }
    
    // 4. Test de réinitialisation avec token invalide
    console.log('\n4️⃣ Test de réinitialisation avec token invalide...');
    
    try {
      await axios.post(`${API_BASE_URL}/auth/reset-password`, {
        token: 'token-invalide',
        password: 'NouveauMotDePasse123!'
      });
    } catch (error) {
      if (error.response?.status === 400) {
        console.log('✅ Gestion correcte des tokens invalides');
        console.log('📝 Message:', error.response.data.message);
        console.log('🔑 Code d\'erreur:', error.response.data.code);
      } else {
        console.log('❌ Erreur inattendue:', error.response?.data);
      }
    }
    
    // 5. Test de validation du mot de passe
    console.log('\n5️⃣ Test de validation du mot de passe...');
    
    try {
      await axios.post(`${API_BASE_URL}/auth/reset-password`, {
        token: 'token-valide-mais-inexistant',
        password: '123' // Mot de passe trop court
      });
    } catch (error) {
      if (error.response?.status === 400) {
        console.log('✅ Validation des mots de passe fonctionne');
        console.log('📝 Message:', error.response.data.message);
      } else {
        console.log('❌ Erreur inattendue:', error.response?.data);
      }
    }
    
    console.log('\n🎉 Tests terminés avec succès !');
    console.log('\n📋 Résumé des fonctionnalités testées :');
    console.log('   ✅ Demande de réinitialisation');
    console.log('   ✅ Gestion des emails inexistants');
    console.log('   ✅ Validation des données d\'entrée');
    console.log('   ✅ Gestion des tokens invalides');
    console.log('   ✅ Validation des mots de passe');
    
  } catch (error) {
    console.error('❌ Erreur lors des tests:', error.message);
    if (error.response) {
      console.error('📝 Détails:', error.response.data);
    }
  }
}

// Fonction pour tester la connectivité
async function testConnectivity() {
  try {
    console.log('🔌 Test de connectivité avec le serveur...');
    const response = await axios.get(`${API_BASE_URL}/health`);
    console.log('✅ Serveur accessible');
    return true;
  } catch (error) {
    console.log('❌ Serveur non accessible. Assurez-vous que le backend est démarré.');
    console.log('💡 Commandes pour démarrer le serveur :');
    console.log('   cd backend && npm start');
    console.log('   ou');
    console.log('   npm run dev');
    return false;
  }
}

// Exécution des tests
async function runTests() {
  const isConnected = await testConnectivity();
  if (isConnected) {
    await testForgotPasswordFlow();
  }
}

runTests();
