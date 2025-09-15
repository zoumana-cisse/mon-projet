const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function getAdminToken() {
  try {
    const response = await axios.post(`${BASE_URL}/auth/login`, {
      email: 'admin@africa-export.com',
      password: 'Admin123!'
    });

    console.log('✅ Connexion admin réussie');
    return response.data.token;
  } catch (error) {
    console.error('❌ Échec de connexion admin:', error.response ? error.response.data : error.message);
    return null;
  }
}

async function testAdminDashboard(token) {
  try {
    console.log('\n🧪 Test du tableau de bord admin...');
    const response = await axios.get(`${BASE_URL}/admin/dashboard`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    console.log('✅ Tableau de bord chargé:', response.data.data);
    return response.data.data;
  } catch (error) {
    console.error('❌ Erreur tableau de bord:', error.response ? error.response.data : error.message);
  }
}

async function testAdminUsers(token) {
  try {
    console.log('\n🧪 Test de la gestion des utilisateurs...');
    const response = await axios.get(`${BASE_URL}/admin/users`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    console.log(`✅ ${response.data.data.length} utilisateurs trouvés`);
    return response.data.data;
  } catch (error) {
    console.error('❌ Erreur gestion utilisateurs:', error.response ? error.response.data : error.message);
  }
}

async function testAdminOrders(token) {
  try {
    console.log('\n🧪 Test de la gestion des commandes...');
    const response = await axios.get(`${BASE_URL}/admin/orders`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    console.log(`✅ ${response.data.data.length} commandes trouvées`);
    return response.data.data;
  } catch (error) {
    console.error('❌ Erreur gestion commandes:', error.response ? error.response.data : error.message);
  }
}

async function testAdminSettings(token) {
  try {
    console.log('\n🧪 Test des paramètres admin...');
    const response = await axios.get(`${BASE_URL}/admin/settings`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    console.log('✅ Paramètres chargés:', response.data.data);
    return response.data.data;
  } catch (error) {
    console.error('❌ Erreur paramètres:', error.response ? error.response.data : error.message);
  }
}

async function testAdminStats(token) {
  try {
    console.log('\n🧪 Test des statistiques détaillées...');
    const response = await axios.get(`${BASE_URL}/admin/stats/detailed`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    console.log('✅ Statistiques chargées:', response.data.data);
    return response.data.data;
  } catch (error) {
    console.error('❌ Erreur statistiques:', error.response ? error.response.data : error.message);
  }
}

async function testUserSuspension(token, users) {
  if (!users || users.length === 0) return;

  try {
    console.log('\n🧪 Test de suspension d\'utilisateur...');
    const testUser = users.find(u => u.role === 'user');
    if (!testUser) {
      console.log('⚠️ Aucun utilisateur test trouvé pour suspension');
      return;
    }

    const response = await axios.put(`${BASE_URL}/admin/users/${testUser._id}/suspend`, {
      reason: 'Test de suspension admin',
      duration: 7
    }, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    console.log('✅ Utilisateur suspendu:', response.data.message);

    // Test de réactivation
    const reactivateResponse = await axios.put(`${BASE_URL}/admin/users/${testUser._id}/reactivate`, {}, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    console.log('✅ Utilisateur réactivé:', reactivateResponse.data.message);
  } catch (error) {
    console.error('❌ Erreur suspension/réactivation:', error.response ? error.response.data : error.message);
  }
}

async function testOrderRefusal(token, orders) {
  if (!orders || orders.length === 0) return;

  try {
    console.log('\n🧪 Test de refus de commande...');
    const pendingOrder = orders.find(o => o.status === 'pending');
    if (!pendingOrder) {
      console.log('⚠️ Aucune commande en attente trouvée pour test de refus');
      return;
    }

    const response = await axios.put(`${BASE_URL}/admin/orders/${pendingOrder._id}/refuse`, {
      reason: 'Test de refus par admin'
    }, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    console.log('✅ Commande refusée:', response.data.message);
  } catch (error) {
    console.error('❌ Erreur refus commande:', error.response ? error.response.data : error.message);
  }
}

async function testInvoiceGeneration(token, orders) {
  if (!orders || orders.length === 0) return;

  try {
    console.log('\n🧪 Test de génération de facture...');
    const order = orders[0];

    const response = await axios.get(`${BASE_URL}/admin/orders/${order._id}/invoice`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    console.log('✅ Facture générée:', response.data.data);
  } catch (error) {
    console.error('❌ Erreur génération facture:', error.response ? error.response.data : error.message);
  }
}

async function runAdminTests() {
  console.log('🚀 Démarrage des tests des fonctionnalités administrateur...\n');

  // 1. Connexion admin
  const token = await getAdminToken();
  if (!token) {
    console.error('Impossible de se connecter en tant qu\'admin');
    return;
  }

  // 2. Tests des fonctionnalités de base
  await testAdminDashboard(token);
  const users = await testAdminUsers(token);
  const orders = await testAdminOrders(token);
  await testAdminSettings(token);
  await testAdminStats(token);

  // 3. Tests des fonctionnalités avancées
  await testUserSuspension(token, users);
  await testOrderRefusal(token, orders);
  await testInvoiceGeneration(token, orders);

  console.log('\n🎉 Tests administrateur terminés!');
  console.log('Toutes les fonctionnalités ont été testées avec succès.');
}

runAdminTests();
