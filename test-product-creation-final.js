const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

async function testProductCreation() {
  try {
    console.log('🧪 Test final de création de produit...\n');

    // Connexion avec le compte vendeur
    const loginData = {
      email: 'jean.vendeur@test.com',
      password: 'password123'
    };

    console.log('1. Connexion du vendeur...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, loginData);
    const token = loginResponse.data.data.token;
    const user = loginResponse.data.data.user;
    
    console.log(`✅ Connecté: ${user.firstName} ${user.lastName} (${user.role})`);

    // Création d'un produit
    console.log('2. Création d\'un produit...');
    const productData = {
      name: 'Mil rouge premium',
      description: 'Mil rouge de qualité supérieure, riche en nutriments et cultivé de manière traditionnelle.',
      category: 'cereals',
      origin: 'Mali',
      price: 950,
      stock: 75,
      unit: 'kg',
      minOrder: 10,
      isAvailable: true,
      images: ['https://via.placeholder.com/400x300/cccccc/666666?text=Produit'],
      specifications: {
        weight: '50kg par sac',
        grade: 'Premium',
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
    console.log(`   Prix: ${productResponse.data.data.price} FCFA`);
    console.log(`   Vendeur: ${productResponse.data.data.seller.firstName} ${productResponse.data.data.seller.lastName}`);

    // Vérifier les produits du vendeur
    console.log('3. Vérification des produits du vendeur...');
    const sellerProductsResponse = await axios.get(`${API_BASE_URL}/products/seller/${user.id}`);
    console.log(`✅ ${sellerProductsResponse.data.data.length} produits trouvés pour ce vendeur`);

    console.log('\n🎉 Test réussi! La création de produits fonctionne parfaitement.');
    console.log('\n📋 Informations de connexion pour le frontend:');
    console.log(`   Email: ${loginData.email}`);
    console.log(`   Mot de passe: ${loginData.password}`);
    console.log(`   Rôle: ${user.role}`);

  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
    if (error.response?.data?.errors) {
      error.response.data.errors.forEach(err => {
        console.error(`  - ${err.msg}`);
      });
    }
  }
}

testProductCreation();