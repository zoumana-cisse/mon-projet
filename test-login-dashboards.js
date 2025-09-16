const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

async function testLoginDashboards() {
  try {
    console.log('🔍 Test des connexions et dashboards...\n');

    // 1. Test connexion Admin
    console.log('1. Test connexion Admin...');
    const adminLogin = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: 'admin@test.com',
      password: 'password123'
    });
    console.log('✅ Admin connecté:', adminLogin.data.user.role);
    const adminToken = adminLogin.data.token;

    // 2. Test connexion Vendeur
    console.log('\n2. Test connexion Vendeur...');
    const sellerLogin = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: 'vendeur@test.com',
      password: 'password123'
    });
    console.log('✅ Vendeur connecté:', sellerLogin.data.user.role);
    const sellerToken = sellerLogin.data.token;

    // 3. Test connexion Acheteur
    console.log('\n3. Test connexion Acheteur...');
    const buyerLogin = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: 'acheteur@test.com',
      password: 'password123'
    });
    console.log('✅ Acheteur connecté:', buyerLogin.data.user.role);
    const buyerToken = buyerLogin.data.token;

    // 4. Test des APIs de dashboard
    console.log('\n4. Test des APIs de dashboard...');
    
    // Test Admin Dashboard
    try {
      const adminDashboard = await axios.get(`${API_BASE_URL}/admin/dashboard`, {
        headers: { Authorization: `Bearer ${adminToken}` }
      });
      console.log('✅ Admin Dashboard API fonctionne');
      console.log('   - Total utilisateurs:', adminDashboard.data.data?.totalUsers || 0);
      console.log('   - Total produits:', adminDashboard.data.data?.totalProducts || 0);
    } catch (error) {
      console.log('❌ Admin Dashboard API:', error.response?.data?.message || error.message);
    }

    // Test User Dashboard
    try {
      const userDashboard = await axios.get(`${API_BASE_URL}/user/dashboard`, {
        headers: { Authorization: `Bearer ${buyerToken}` }
      });
      console.log('✅ User Dashboard API fonctionne');
      console.log('   - Total commandes:', userDashboard.data.data?.orders?.total || 0);
      console.log('   - Total dépensé:', userDashboard.data.data?.totalSpent || 0);
    } catch (error) {
      console.log('❌ User Dashboard API:', error.response?.data?.message || error.message);
    }

    // Test Seller Dashboard
    try {
      const sellerDashboard = await axios.get(`${API_BASE_URL}/seller/dashboard`, {
        headers: { Authorization: `Bearer ${sellerToken}` }
      });
      console.log('✅ Seller Dashboard API fonctionne');
      console.log('   - Total produits:', sellerDashboard.data.data?.totalProducts || 0);
      console.log('   - Total ventes:', sellerDashboard.data.data?.totalSales || 0);
    } catch (error) {
      console.log('❌ Seller Dashboard API:', error.response?.data?.message || error.message);
    }

    console.log('\n🎉 Test des connexions et dashboards terminé !');
    console.log('\n📋 URLs à tester dans le navigateur :');
    console.log('• Admin: http://localhost:3000/admin');
    console.log('• Vendeur: http://localhost:3000/seller');
    console.log('• Acheteur: http://localhost:3000/dashboard');
    console.log('\n🔑 Comptes de test :');
    console.log('• Admin: admin@test.com / password123');
    console.log('• Vendeur: vendeur@test.com / password123');
    console.log('• Acheteur: acheteur@test.com / password123');

  } catch (error) {
    console.error('❌ Erreur lors du test:', error.response ? error.response.data : error.message);
  }
}

testLoginDashboards();

