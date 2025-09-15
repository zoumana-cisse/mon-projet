const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function setupCompleteDemo() {
  console.log('🚀 Configuration de la démo complète...\n');

  try {
    // 1. Créer des vendeurs
    console.log('1. Création des vendeurs...');
    const sellers = [
      {
        email: 'marie.diallo@export.sn',
        password: 'password123',
        firstName: 'Marie',
        lastName: 'Diallo',
        role: 'seller',
        company: 'Diallo Export SARL',
        phone: '+221 77 123 45 67'
      },
      {
        email: 'amadou.ba@agri.ml',
        password: 'password123',
        firstName: 'Amadou',
        lastName: 'Ba',
        role: 'seller',
        company: 'Ba Agriculture',
        phone: '+223 66 789 01 23'
      }
    ];

    const sellerTokens = {};
    for (const sellerData of sellers) {
      try {
        const response = await axios.post(`${BASE_URL}/auth/register`, sellerData);
        sellerTokens[sellerData.firstName] = {
          token: response.data.data.token,
          id: response.data.data.user.id
        };
        console.log(`✅ Vendeur créé: ${sellerData.firstName} ${sellerData.lastName}`);
      } catch (error) {
        if (error.response?.status === 400) {
          const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
            email: sellerData.email,
            password: sellerData.password
          });
          sellerTokens[sellerData.firstName] = {
            token: loginResponse.data.data.token,
            id: loginResponse.data.data.user.id
          };
          console.log(`✅ Vendeur connecté: ${sellerData.firstName} ${sellerData.lastName}`);
        }
      }
    }

    // 2. Créer des acheteurs
    console.log('\n2. Création des acheteurs...');
    const buyers = [
      {
        email: 'jean.dupont@import.fr',
        password: 'password123',
        firstName: 'Jean',
        lastName: 'Dupont',
        role: 'user'
      },
      {
        email: 'fatou.sow@commerce.sn',
        password: 'password123',
        firstName: 'Fatou',
        lastName: 'Sow',
        role: 'user'
      }
    ];

    for (const buyerData of buyers) {
      try {
        await axios.post(`${BASE_URL}/auth/register`, buyerData);
        console.log(`✅ Acheteur créé: ${buyerData.firstName} ${buyerData.lastName}`);
      } catch (error) {
        if (error.response?.status === 400) {
          console.log(`✅ Acheteur existe: ${buyerData.firstName} ${buyerData.lastName}`);
        }
      }
    }

    // 3. Créer des produits
    console.log('\n3. Création des produits...');
    const products = [
      {
        seller: 'Marie',
        name: 'Riz Jasmin Premium',
        description: 'Riz jasmin de qualité supérieure, cultivé au Sénégal. Parfait pour l\'export vers l\'Europe. Grains longs et parfumés.',
        price: 850,
        category: 'cereals',
        origin: 'Sénégal',
        stock: 1000,
        unit: 'kg',
        images: ['https://via.placeholder.com/400x300/4ade80/ffffff?text=Riz+Jasmin']
      },
      {
        seller: 'Marie',
        name: 'Fonio Blanc Bio',
        description: 'Fonio blanc biologique, céréale ancestrale d\'Afrique de l\'Ouest. Riche en protéines et sans gluten.',
        price: 1200,
        category: 'cereals',
        origin: 'Sénégal',
        stock: 500,
        unit: 'kg',
        images: ['https://via.placeholder.com/400x300/f59e0b/ffffff?text=Fonio+Blanc']
      },
      {
        seller: 'Amadou',
        name: 'Mil Rouge Traditionnel',
        description: 'Mil rouge cultivé selon les méthodes traditionnelles au Mali. Excellent pour la fabrication de couscous.',
        price: 650,
        category: 'cereals',
        origin: 'Mali',
        stock: 800,
        unit: 'kg',
        images: ['https://via.placeholder.com/400x300/ef4444/ffffff?text=Mil+Rouge']
      },
      {
        seller: 'Amadou',
        name: 'Arachides Décortiquées',
        description: 'Arachides décortiquées de première qualité. Idéales pour l\'industrie alimentaire et l\'export.',
        price: 750,
        category: 'legumes',
        origin: 'Mali',
        stock: 1200,
        unit: 'kg',
        images: ['https://via.placeholder.com/400x300/8b5cf6/ffffff?text=Arachides']
      }
    ];

    for (const productData of products) {
      try {
        const sellerInfo = sellerTokens[productData.seller];
        if (!sellerInfo) {
          console.log(`⚠️ Vendeur ${productData.seller} non trouvé`);
          continue;
        }

        const { seller, ...productInfo } = productData;
        const response = await axios.post(
          `${BASE_URL}/products`,
          productInfo,
          { headers: { Authorization: `Bearer ${sellerInfo.token}` } }
        );
        console.log(`✅ Produit créé: ${productData.name} (${productData.seller})`);
      } catch (error) {
        console.log(`⚠️ Erreur produit ${productData.name}:`, error.response?.data?.message || error.message);
      }
    }

    // 4. Vérification finale
    console.log('\n4. Vérification finale...');
    const productsResponse = await axios.get(`${BASE_URL}/products`);
    const allProducts = productsResponse.data.data;
    
    console.log(`✅ Total produits: ${allProducts.length}`);
    allProducts.forEach(product => {
      const sellerInfo = product.seller?.firstName 
        ? `${product.seller.firstName} ${product.seller.lastName}` 
        : 'Vendeur inconnu';
      console.log(`- ${product.name} (${sellerInfo}) - ${product.price} FCFA`);
    });

    console.log('\n🎉 Démo complète configurée !');
    console.log('\n📋 Comptes créés:');
    console.log('👥 Vendeurs:');
    console.log('- marie.diallo@export.sn / password123');
    console.log('- amadou.ba@agri.ml / password123');
    console.log('👤 Acheteurs:');
    console.log('- jean.dupont@import.fr / password123');
    console.log('- fatou.sow@commerce.sn / password123');

    console.log('\n🌐 Test du système:');
    console.log('1. Connectez-vous avec un compte acheteur');
    console.log('2. Allez sur /products pour voir les produits');
    console.log('3. Testez: Chat, Commande rapide, Ajout panier');
    console.log('4. Connectez-vous avec un vendeur pour créer des produits');

  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
    if (error.code === 'ECONNREFUSED') {
      console.log('💡 Démarrez le serveur avec: cd backend && npm start');
    }
  }
}

setupCompleteDemo();