const axios = require('axios');

const API_URL = 'http://localhost:5002/api';

const testAccounts = [
  {
    name: 'Admin',
    email: 'admin@africa-export.com',
    password: 'Admin123!',
    expectedRole: 'admin'
  },
  {
    name: 'Vendeur',
    email: 'vendeur@africa-export.com',
    password: 'Vendeur123!',
    expectedRole: 'seller'
  },
  {
    name: 'Acheteur',
    email: 'user@africa-export.com',
    password: 'User123!',
    expectedRole: 'user'
  }
];

async function testLogin() {
  console.log('🧪 Test de connexion des comptes...\n');

  for (const account of testAccounts) {
    try {
      console.log(`📝 Test de connexion: ${account.name} (${account.email})`);
      
      const response = await axios.post(`${API_URL}/auth/login`, {
        email: account.email,
        password: account.password
      });

      if (response.data.success) {
        const user = response.data.data.user;
        console.log(`✅ Connexion réussie!`);
        console.log(`   - Nom: ${user.firstName} ${user.lastName}`);
        console.log(`   - Rôle: ${user.role}`);
        console.log(`   - Vérifié: ${user.isVerified}`);
        console.log(`   - Token reçu: ${response.data.data.token ? 'Oui' : 'Non'}`);
      } else {
        console.log(`❌ Échec: ${response.data.message}`);
      }
    } catch (error) {
      console.log(`❌ Erreur de connexion: ${error.response?.data?.message || error.message}`);
    }
    console.log('');
  }
}

testLogin();