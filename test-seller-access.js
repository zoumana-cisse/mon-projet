const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

async function testSellerAccess() {
  try {
    console.log('🧪 Test d\'accès vendeur...\n');

    // Test avec un compte vendeur existant
    const loginData = {
      email: 'ceceduonamou1@gmail.com', // Utilisateur avec rôle seller
      password: 'password123' // Mot de passe par défaut
    };

    console.log('1. Tentative de connexion avec un compte vendeur...');
    try {
      const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, loginData);
      const token = loginResponse.data.token;
      console.log('✅ Connexion réussie');

      // Vérifier le profil
      console.log('2. Vérification du profil...');
      const profileResponse = await axios.get(`${API_BASE_URL}/auth/profile`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      const user = profileResponse.data.user;
      console.log(`✅ Profil: ${user.firstName} ${user.lastName}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Rôle: ${user.role}`);
      console.log(`   Entreprise: ${user.company || 'Non spécifiée'}`);

      if (user.role === 'seller') {
        console.log('✅ L\'utilisateur a bien le rôle vendeur');
        
        // Test d'accès aux produits du vendeur
        console.log('3. Test d\'accès aux produits du vendeur...');
        const productsResponse = await axios.get(`${API_BASE_URL}/products/seller/${user._id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        console.log(`✅ ${productsResponse.data.data.length} produits trouvés pour ce vendeur`);
      } else {
        console.log('❌ L\'utilisateur n\'a pas le rôle vendeur');
      }

    } catch (loginError) {
      if (loginError.response?.status === 401) {
        console.log('❌ Identifiants incorrects');
        
        // Essayer avec l'autre compte vendeur
        console.log('\nTentative avec l\'autre compte vendeur...');
        const altLoginData = {
          email: 'vendeur-test@test.com',
          password: 'password123'
        };
        
        const altLoginResponse = await axios.post(`${API_BASE_URL}/auth/login`, altLoginData);
        const token = altLoginResponse.data.token;
        console.log('✅ Connexion réussie avec le compte alternatif');
        
        const profileResponse = await axios.get(`${API_BASE_URL}/auth/profile`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        const user = profileResponse.data.user;
        console.log(`✅ Profil: ${user.firstName} ${user.lastName} (${user.role})`);
        
      } else {
        throw loginError;
      }
    }

  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
  }
}

testSellerAccess();