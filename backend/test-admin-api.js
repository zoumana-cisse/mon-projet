const axios = require('axios');

async function testAdminAPI() {
  try {
    console.log('🔌 Test de l\'API admin...');
    
    // Test de login admin
    const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'admin@test.com',
      password: 'password123'
    });
    
    console.log('✅ Login admin réussi');
    const token = loginResponse.data.data.token;
    
    // Test de l'endpoint du dashboard admin
    const dashboardResponse = await axios.get('http://localhost:5000/api/admin/dashboard', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Dashboard admin récupéré:');
    console.log('📊 Données:', JSON.stringify(dashboardResponse.data.data, null, 2));
    
  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
  }
}

testAdminAPI();



async function testAdminAPI() {
  try {
    console.log('🔌 Test de l\'API admin...');
    
    // Test de login admin
    const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'admin@test.com',
      password: 'password123'
    });
    
    console.log('✅ Login admin réussi');
    const token = loginResponse.data.data.token;
    
    // Test de l'endpoint du dashboard admin
    const dashboardResponse = await axios.get('http://localhost:5000/api/admin/dashboard', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Dashboard admin récupéré:');
    console.log('📊 Données:', JSON.stringify(dashboardResponse.data.data, null, 2));
    
  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
  }
}

testAdminAPI();


async function testAdminAPI() {
  try {
    console.log('🔌 Test de l\'API admin...');
    
    // Test de login admin
    const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'admin@test.com',
      password: 'password123'
    });
    
    console.log('✅ Login admin réussi');
    const token = loginResponse.data.data.token;
    
    // Test de l'endpoint du dashboard admin
    const dashboardResponse = await axios.get('http://localhost:5000/api/admin/dashboard', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Dashboard admin récupéré:');
    console.log('📊 Données:', JSON.stringify(dashboardResponse.data.data, null, 2));
    
  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
  }
}

testAdminAPI();



async function testAdminAPI() {
  try {
    console.log('🔌 Test de l\'API admin...');
    
    // Test de login admin
    const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'admin@test.com',
      password: 'password123'
    });
    
    console.log('✅ Login admin réussi');
    const token = loginResponse.data.data.token;
    
    // Test de l'endpoint du dashboard admin
    const dashboardResponse = await axios.get('http://localhost:5000/api/admin/dashboard', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Dashboard admin récupéré:');
    console.log('📊 Données:', JSON.stringify(dashboardResponse.data.data, null, 2));
    
  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
  }
}

testAdminAPI();

