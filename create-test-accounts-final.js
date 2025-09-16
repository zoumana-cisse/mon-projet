const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

async function createTestAccounts() {
  try {
    console.log('🔍 Création des comptes de test...\n');

    // 1. Créer un vendeur
    console.log('1. Création du vendeur...');
    try {
      const sellerResponse = await axios.post(`${API_BASE_URL}/auth/register`, {
        firstName: 'Vendeur',
        lastName: 'Test',
        email: 'vendeur@test.com',
        password: 'password123',
        phone: '771234567',
        role: 'seller'
      });
      console.log('✅ Vendeur créé:', sellerResponse.data.user.email);
    } catch (error) {
      if (error.response?.data?.message?.includes('déjà')) {
        console.log('✅ Vendeur existe déjà');
      } else {
        console.log('❌ Erreur vendeur:', error.response?.data?.message);
      }
    }

    // 2. Créer un acheteur
    console.log('\n2. Création de l\'acheteur...');
    try {
      const buyerResponse = await axios.post(`${API_BASE_URL}/auth/register`, {
        firstName: 'Acheteur',
        lastName: 'Test',
        email: 'acheteur@test.com',
        password: 'password123',
        phone: '771234567',
        role: 'user'
      });
      console.log('✅ Acheteur créé:', buyerResponse.data.user.email);
    } catch (error) {
      if (error.response?.data?.message?.includes('déjà')) {
        console.log('✅ Acheteur existe déjà');
      } else {
        console.log('❌ Erreur acheteur:', error.response?.data?.message);
      }
    }

    // 3. Tester les connexions
    console.log('\n3. Test des connexions...');
    
    // Test vendeur
    try {
      const sellerLogin = await axios.post(`${API_BASE_URL}/auth/login`, {
        email: 'vendeur@test.com',
        password: 'password123'
      });
      console.log('✅ Vendeur connecté:', sellerLogin.data.user.role);
    } catch (error) {
      console.log('❌ Erreur connexion vendeur:', error.response?.data?.message);
    }

    // Test acheteur
    try {
      const buyerLogin = await axios.post(`${API_BASE_URL}/auth/login`, {
        email: 'acheteur@test.com',
        password: 'password123'
      });
      console.log('✅ Acheteur connecté:', buyerLogin.data.user.role);
    } catch (error) {
      console.log('❌ Erreur connexion acheteur:', error.response?.data?.message);
    }

    console.log('\n🎉 Comptes de test prêts !');
    console.log('\n📋 URLs à tester dans le navigateur :');
    console.log('• Vendeur: http://localhost:3000/seller');
    console.log('• Acheteur: http://localhost:3000/dashboard');
    console.log('\n🔑 Comptes de test :');
    console.log('• Vendeur: vendeur@test.com / password123');
    console.log('• Acheteur: acheteur@test.com / password123');

  } catch (error) {
    console.error('❌ Erreur lors de la création des comptes:', error.response ? error.response.data : error.message);
  }
}

createTestAccounts();

