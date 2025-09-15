const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

async function testCeceProduct() {
  try {
    console.log('🧪 Test création produit avec compte Cécé...\n');

    // Connexion avec le compte Cécé
    const loginData = {
      email: 'ceceduonamou1@gmail.com',
      password: 'password123' // Essayons le mot de passe par défaut
    };

    console.log('1. Tentative de connexion...');
    try {
      const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, loginData);
      const token = loginResponse.data.data.token;
      const user = loginResponse.data.data.user;
      
      console.log(`✅ Connecté: ${user.firstName} ${user.lastName} (${user.role})`);

      // Création d'un produit
      console.log('2. Création d\'un produit...');
      const productData = {
        name: 'Fonio bio premium',
        description: 'Fonio biologique de qualité supérieure, cultivé traditionnellement en Guinée.',
        category: 'cereals',
        origin: 'Guinée',
        price: 1200,
        stock: 50,
        unit: 'kg',
        minOrder: 5,
        isAvailable: true,
        images: ['https://via.placeholder.com/400x300/cccccc/666666?text=Fonio'],
        specifications: {
          weight: '25kg par sac',
          grade: 'Bio Premium',
          organic: true
        }
      };

      const productResponse = await axios.post(`${API_BASE_URL}/products`, productData, {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      console.log('✅ Produit créé avec succès!');
      console.log(`   ID: ${productResponse.data.data._id}`);
      console.log(`   Nom: ${productResponse.data.data.name}`);

      // Vérifier les produits
      console.log('3. Vérification des produits...');
      const productsResponse = await axios.get(`${API_BASE_URL}/products`);
      console.log(`✅ ${productsResponse.data.data.length} produits au total`);

      console.log('\n🎉 Test réussi! Le produit a été créé.');

    } catch (loginError) {
      if (loginError.response?.status === 401) {
        console.log('❌ Identifiants incorrects. Essayons de créer un nouveau mot de passe...');
        
        // Essayer de réinitialiser le mot de passe
        console.log('Tentative de réinitialisation...');
        await axios.post(`${API_BASE_URL}/auth/forgot-password`, {
          email: 'ceceduonamou1@gmail.com'
        });
        console.log('📧 Email de réinitialisation envoyé (si configuré)');
        
      } else {
        throw loginError;
      }
    }

  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
  }
}

testCeceProduct();