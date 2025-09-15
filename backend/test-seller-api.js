const axios = require('axios');

async function testSellerAPI() {
  try {
    console.log('🔌 Test de l\'API vendeur...');
    
    // D'abord, testons la connexion au backend
    const healthCheck = await axios.get('http://localhost:5000/api/health');
    console.log('✅ Backend connecté:', healthCheck.data);
    
    // Testons l'endpoint de login pour obtenir un token vendeur
    const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'test@example.com',
      password: 'password123'
    });
    
    console.log('✅ Login vendeur réussi');
    const token = loginResponse.data.data.token;
    
    // Testons l'endpoint du dashboard vendeur
    const dashboardResponse = await axios.get('http://localhost:5000/api/users/seller/dashboard', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Dashboard vendeur récupéré:');
    console.log('📊 Données:', JSON.stringify(dashboardResponse.data.data, null, 2));
    
  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
  }
}

testSellerAPI();



async function testSellerAPI() {
  try {
    console.log('🔌 Test de l\'API vendeur...');
    
    // D'abord, testons la connexion au backend
    const healthCheck = await axios.get('http://localhost:5000/api/health');
    console.log('✅ Backend connecté:', healthCheck.data);
    
    // Testons l'endpoint de login pour obtenir un token vendeur
    const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'test@example.com',
      password: 'password123'
    });
    
    console.log('✅ Login vendeur réussi');
    const token = loginResponse.data.data.token;
    
    // Testons l'endpoint du dashboard vendeur
    const dashboardResponse = await axios.get('http://localhost:5000/api/users/seller/dashboard', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Dashboard vendeur récupéré:');
    console.log('📊 Données:', JSON.stringify(dashboardResponse.data.data, null, 2));
    
  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
  }
}

testSellerAPI();


async function testSellerAPI() {
  try {
    console.log('🔌 Test de l\'API vendeur...');
    
    // D'abord, testons la connexion au backend
    const healthCheck = await axios.get('http://localhost:5000/api/health');
    console.log('✅ Backend connecté:', healthCheck.data);
    
    // Testons l'endpoint de login pour obtenir un token vendeur
    const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'test@example.com',
      password: 'password123'
    });
    
    console.log('✅ Login vendeur réussi');
    const token = loginResponse.data.data.token;
    
    // Testons l'endpoint du dashboard vendeur
    const dashboardResponse = await axios.get('http://localhost:5000/api/users/seller/dashboard', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Dashboard vendeur récupéré:');
    console.log('📊 Données:', JSON.stringify(dashboardResponse.data.data, null, 2));
    
  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
  }
}

testSellerAPI();



async function testSellerAPI() {
  try {
    console.log('🔌 Test de l\'API vendeur...');
    
    // D'abord, testons la connexion au backend
    const healthCheck = await axios.get('http://localhost:5000/api/health');
    console.log('✅ Backend connecté:', healthCheck.data);
    
    // Testons l'endpoint de login pour obtenir un token vendeur
    const loginResponse = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'test@example.com',
      password: 'password123'
    });
    
    console.log('✅ Login vendeur réussi');
    const token = loginResponse.data.data.token;
    
    // Testons l'endpoint du dashboard vendeur
    const dashboardResponse = await axios.get('http://localhost:5000/api/users/seller/dashboard', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    console.log('✅ Dashboard vendeur récupéré:');
    console.log('📊 Données:', JSON.stringify(dashboardResponse.data.data, null, 2));
    
  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
  }
}

testSellerAPI();

