const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function createTestProducts() {
  console.log('🛍️ Création de produits de test...\n');

  try {
    // 1. Créer un vendeur de test
    console.log('1. Création du vendeur...');
    let sellerToken, sellerId;
    
    try {
      const sellerResponse = await axios.post(`${BASE_URL}/auth/register`, {
        email: 'vendeur-test@test.com',
        password: 'password123',
        firstName: 'Marie',
        lastName: 'Diallo',
        role: 'seller',
        company: 'Diallo Export'
      });
      sellerToken = sellerResponse.data.data.token;
      sellerId = sellerResponse.data.data.user.id;
      console.log('✅ Vendeur créé:', sellerResponse.data.data.user.firstName);
    } catch (error) {
      if (error.response?.status === 400) {
        // Vendeur existe déjà, se connecter
        const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
          email: 'vendeur-test@test.com',
          password: 'password123'
        });
        sellerToken = loginResponse.data.data.token;
        sellerId = loginResponse.data.data.user.id;
        console.log('✅ Vendeur connecté:', loginResponse.data.data.user.firstName);
      } else {
        throw error;
      }
    }

    // 2. Créer des produits
    console.log('\n2. Création des produits...');
    
    const products = [
      {
        name: 'Riz Jasmin Premium',
        description: 'Riz jasmin de qualité supérieure, parfait pour l\'export',
        price: 850,
        category: 'cereals',
        images: ['/placeholder.jpg']
      },
      {
        name: 'Mil Rouge Bio',
        description: 'Mil rouge biologique cultivé au Sénégal',
        price: 650,
        category: 'cereals',
        images: ['/placeholder.jpg']
      },
      {
        name: 'Fonio Blanc',
        description: 'Fonio blanc traditionnel, céréale ancestrale',
        price: 1200,
        category: 'cereals',
        images: ['/placeholder.jpg']
      }
    ];

    for (const productData of products) {
      try {
        const response = await axios.post(
          `${BASE_URL}/products`,
          productData,
          { headers: { Authorization: `Bearer ${sellerToken}` } }
        );
        console.log('✅ Produit créé:', response.data.data.name);
      } catch (error) {
        console.log('⚠️ Erreur produit:', productData.name, error.response?.data?.message);
      }
    }

    // 3. Vérifier les produits créés
    console.log('\n3. Vérification des produits...');
    const productsResponse = await axios.get(`${BASE_URL}/products`);
    console.log('✅ Produits disponibles:', productsResponse.data.data.length);
    
    productsResponse.data.data.forEach(product => {
      console.log(`- ${product.name} (Vendeur: ${product.seller?.firstName || 'N/A'})`);
    });

    console.log('\n🎉 Produits de test créés avec succès !');
    console.log('🌐 Allez sur http://localhost:3000/products pour les voir');
    console.log('💬 Testez le chat en cliquant sur "Contacter" sur une carte produit');

  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
    if (error.code === 'ECONNREFUSED') {
      console.log('💡 Assurez-vous que le serveur est démarré avec: npm start');
    }
  }
}

createTestProducts();