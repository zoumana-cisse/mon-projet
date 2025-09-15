const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

// Données de test
const testUsers = {
  buyer: {
    email: 'acheteur@test.com',
    password: 'password123',
    firstName: 'Jean',
    lastName: 'Dupont',
    role: 'user'
  },
  seller: {
    email: 'vendeur@test.com',
    password: 'password123',
    firstName: 'Marie',
    lastName: 'Martin',
    role: 'seller'
  }
};

let tokens = {};
let users = {};

async function testChatSystem() {
  console.log('🧪 Test du système de chat...\n');

  try {
    // 1. Créer les utilisateurs de test
    console.log('1. Création des utilisateurs de test...');
    
    for (const [role, userData] of Object.entries(testUsers)) {
      try {
        const response = await axios.post(`${BASE_URL}/auth/register`, userData);
        tokens[role] = response.data.data.token;
        users[role] = response.data.data.user;
        console.log(`✅ ${role} créé:`, users[role].firstName);
      } catch (error) {
        if (error.response?.status === 400) {
          // Utilisateur existe déjà, se connecter
          const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
            email: userData.email,
            password: userData.password
          });
          tokens[role] = loginResponse.data.data.token;
          users[role] = loginResponse.data.data.user;
          console.log(`✅ ${role} connecté:`, users[role].firstName);
        } else {
          throw error;
        }
      }
    }

    // 2. Créer une conversation
    console.log('\n2. Création d\'une conversation...');
    const conversationResponse = await axios.post(
      `${BASE_URL}/messages/conversations`,
      { recipientId: users.seller.id },
      { headers: { Authorization: `Bearer ${tokens.buyer}` } }
    );
    const conversation = conversationResponse.data.data;
    console.log('✅ Conversation créée:', conversation._id);

    // 3. Envoyer des messages
    console.log('\n3. Envoi de messages...');
    
    const messages = [
      { sender: 'buyer', content: 'Bonjour, je suis intéressé par vos produits' },
      { sender: 'seller', content: 'Bonjour ! Merci pour votre intérêt. Quel produit vous intéresse ?' },
      { sender: 'buyer', content: 'Je cherche du riz de qualité pour l\'export' },
      { sender: 'seller', content: 'Parfait ! J\'ai du riz jasmin excellent. Quelle quantité souhaitez-vous ?' }
    ];

    for (const msg of messages) {
      const response = await axios.post(
        `${BASE_URL}/messages/conversations/${conversation._id}/messages`,
        { content: msg.content },
        { headers: { Authorization: `Bearer ${tokens[msg.sender]}` } }
      );
      console.log(`✅ Message envoyé par ${msg.sender}:`, msg.content.substring(0, 30) + '...');
    }

    // 4. Récupérer les conversations
    console.log('\n4. Récupération des conversations...');
    
    const buyerConversations = await axios.get(
      `${BASE_URL}/messages/conversations`,
      { headers: { Authorization: `Bearer ${tokens.buyer}` } }
    );
    console.log('✅ Conversations acheteur:', buyerConversations.data.data.length);

    const sellerConversations = await axios.get(
      `${BASE_URL}/messages/conversations`,
      { headers: { Authorization: `Bearer ${tokens.seller}` } }
    );
    console.log('✅ Conversations vendeur:', sellerConversations.data.data.length);

    // 5. Récupérer les messages
    console.log('\n5. Récupération des messages...');
    
    const messagesResponse = await axios.get(
      `${BASE_URL}/messages/conversations/${conversation._id}/messages`,
      { headers: { Authorization: `Bearer ${tokens.buyer}` } }
    );
    console.log('✅ Messages récupérés:', messagesResponse.data.data.length);

    // 6. Marquer comme lu
    console.log('\n6. Marquage comme lu...');
    
    await axios.put(
      `${BASE_URL}/messages/conversations/${conversation._id}/read`,
      {},
      { headers: { Authorization: `Bearer ${tokens.seller}` } }
    );
    console.log('✅ Messages marqués comme lus');

    console.log('\n🎉 Tous les tests de chat passent !');
    console.log('🚀 Le système de chat fonctionne correctement.');

    // Afficher les informations de test
    console.log('\n📋 Informations de test:');
    console.log('Acheteur:', testUsers.buyer.email, '/ password123');
    console.log('Vendeur:', testUsers.seller.email, '/ password123');
    console.log('Conversation ID:', conversation._id);

  } catch (error) {
    console.error('❌ Erreur lors des tests:', error.response?.data || error.message);
    if (error.code === 'ECONNREFUSED') {
      console.log('💡 Assurez-vous que le serveur est démarré avec: npm start');
    }
  }
}

testChatSystem();