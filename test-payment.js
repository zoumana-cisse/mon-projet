const axios = require('axios');

async function getTestToken() {
  try {
    const response = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'user@africa-export.com',
      password: 'User123!'
    });

    return response.data.token;
  } catch (error) {
    console.error('Erreur lors de la récupération du token:', error.message);
    return null;
  }
}

async function createTestOrder(token) {
  try {
    const orderData = {
      sellerId: '507f1f77bcf86cd799439012', // Example seller ID
      items: [{
        productId: '507f1f77bcf86cd799439013',
        quantity: 1,
        price: 100
      }],
      shippingAddress: {
        firstName: 'Test',
        lastName: 'User',
        street: '123 Test Street',
        city: 'Abidjan',
        country: 'CI',
        postalCode: '00000',
        phone: '+2250700000000'
      }
    };

    const response = await axios.post('http://localhost:5000/api/orders', orderData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    console.log('Commande de test créée:', response.data.order._id);
    return response.data.order._id;
  } catch (error) {
    console.error('Erreur lors de la création de la commande:', error.response ? error.response.data : error.message);
    return null;
  }
}

async function testPaymentMethod(token, orderId, paymentMethod, country = 'CI') {
  try {
    const testData = {
      orderId: orderId,
      paymentMethod: paymentMethod,
      phone: '+2250700000000',
      country: country
    };

    console.log(`\n🧪 Test de ${paymentMethod}...`);
    console.log('Données envoyées:', testData);

    const response = await axios.post('http://localhost:5000/api/payments/initiate', testData, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    console.log(`✅ ${paymentMethod} - Paiement initié avec succès:`);
    console.log('URL de paiement:', response.data.data?.paymentUrl);
    console.log('ID transaction:', response.data.data?.transactionId);

    return response.data;
  } catch (error) {
    console.error(`❌ ${paymentMethod} - Échec de l'initiation:`, error.response ? error.response.data : error.message);
    return null;
  }
}

async function runPaymentTests() {
  console.log('🚀 Démarrage des tests de paiement unifié via CinetPay...\n');

  // 1. Récupérer le token de test
  const token = await getTestToken();
  if (!token) {
    console.error('Impossible de récupérer le token de test');
    return;
  }

  // 2. Créer une commande de test
  const orderId = await createTestOrder(token);
  if (!orderId) {
    console.error('Impossible de créer la commande de test');
    return;
  }

  // 3. Tester chaque méthode de paiement
  const paymentMethods = [
    { method: 'orange_money', country: 'CI' },
    { method: 'mtn_mobile_money', country: 'CI' },
    { method: 'paypal', country: 'CI' },
    { method: 'cinetpay', country: 'CI' } // Test avec opérateur par défaut
  ];

  for (const { method, country } of paymentMethods) {
    await testPaymentMethod(token, orderId, method, country);
  }

  console.log('\n🎉 Tests terminés!');
  console.log('Vérifiez que tous les paiements passent par CinetPay avec les bons canaux.');
}

runPaymentTests();
