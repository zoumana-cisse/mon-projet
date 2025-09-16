const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

async function testDashboards() {
  try {
    console.log('🔍 Test des pages de dashboard pour tous les rôles...\n');

    // 1. Test connexion Admin
    console.log('1. Test connexion Admin...');
    try {
      const adminLogin = await axios.post(`${API_BASE_URL}/auth/login`, {
        email: 'admin@test.com',
        password: 'password123'
      });
      console.log('✅ Admin connecté:', adminLogin.data.user.role);
    } catch (error) {
      console.log('❌ Admin non trouvé, création...');
      // Créer un admin de test
      await axios.post(`${API_BASE_URL}/auth/register`, {
        firstName: 'Admin',
        lastName: 'Test',
        email: 'admin@test.com',
        password: 'password123',
        phone: '771234567',
        role: 'admin'
      });
      console.log('✅ Admin créé');
    }

    // 2. Test connexion Vendeur
    console.log('\n2. Test connexion Vendeur...');
    try {
      const sellerLogin = await axios.post(`${API_BASE_URL}/auth/login`, {
        email: 'vendeur@test.com',
        password: 'password123'
      });
      console.log('✅ Vendeur connecté:', sellerLogin.data.user.role);
    } catch (error) {
      console.log('❌ Vendeur non trouvé, création...');
      await axios.post(`${API_BASE_URL}/auth/register`, {
        firstName: 'Vendeur',
        lastName: 'Test',
        email: 'vendeur@test.com',
        password: 'password123',
        phone: '771234567',
        role: 'seller'
      });
      console.log('✅ Vendeur créé');
    }

    // 3. Test connexion Acheteur
    console.log('\n3. Test connexion Acheteur...');
    try {
      const buyerLogin = await axios.post(`${API_BASE_URL}/auth/login`, {
        email: 'acheteur@test.com',
        password: 'password123'
      });
      console.log('✅ Acheteur connecté:', buyerLogin.data.user.role);
    } catch (error) {
      console.log('❌ Acheteur non trouvé, création...');
      await axios.post(`${API_BASE_URL}/auth/register`, {
        firstName: 'Acheteur',
        lastName: 'Test',
        email: 'acheteur@test.com',
        password: 'password123',
        phone: '771234567',
        role: 'user'
      });
      console.log('✅ Acheteur créé');
    }

    // 4. Test des APIs de dashboard
    console.log('\n4. Test des APIs de dashboard...');
    
    // Test Admin Dashboard
    try {
      const adminToken = (await axios.post(`${API_BASE_URL}/auth/login`, {
        email: 'admin@test.com',
        password: 'password123'
      })).data.token;
      
      const adminDashboard = await axios.get(`${API_BASE_URL}/admin/dashboard`, {
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      console.log('✅ Admin Dashboard API fonctionne');
    } catch (error) {
      console.log('❌ Admin Dashboard API:', error.response?.data?.message || error.message);
    }

    // Test User Dashboard
    try {
      const userToken = (await axios.post(`${API_BASE_URL}/auth/login`, {
        email: 'acheteur@test.com',
        password: 'password123'
      })).data.token;
      
      const userDashboard = await axios.get(`${API_BASE_URL}/user/dashboard`, {
        headers: { Authorization: `Bearer ${userToken}` }
      });
      console.log('✅ User Dashboard API fonctionne');
    } catch (error) {
      console.log('❌ User Dashboard API:', error.response?.data?.message || error.message);
    }

    // Test Seller Dashboard
    try {
      const sellerToken = (await axios.post(`${API_BASE_URL}/auth/login`, {
        email: 'vendeur@test.com',
        password: 'password123'
      })).data.token;
      
      const sellerDashboard = await axios.get(`${API_BASE_URL}/seller/dashboard`, {
        headers: { Authorization: `Bearer ${sellerToken}` }
      });
      console.log('✅ Seller Dashboard API fonctionne');
    } catch (error) {
      console.log('❌ Seller Dashboard API:', error.response?.data?.message || error.message);
    }

    console.log('\n🎉 Test des dashboards terminé !');
    console.log('\n📋 Résumé des URLs à tester dans le navigateur :');
    console.log('• Admin: http://localhost:3000/admin');
    console.log('• Vendeur: http://localhost:3000/seller');
    console.log('• Acheteur: http://localhost:3000/dashboard');

  } catch (error) {
    console.error('❌ Erreur lors du test des dashboards:', error.response ? error.response.data : error.message);
  }
}

testDashboards();

