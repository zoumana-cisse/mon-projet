const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function fixProductsSeller() {
  console.log('🔧 Correction des vendeurs des produits...\n');

  try {
    // 1. Créer/récupérer un vendeur admin
    console.log('1. Création du vendeur admin...');
    let adminToken, adminId;
    
    try {
      const adminResponse = await axios.post(`${BASE_URL}/auth/register`, {
        email: 'admin@africa-export.com',
        password: 'admin123',
        firstName: 'Admin',
        lastName: 'Africa Export',
        role: 'admin'
      });
      adminToken = adminResponse.data.data.token;
      adminId = adminResponse.data.data.user.id;
      console.log('✅ Admin créé');
    } catch (error) {
      if (error.response?.status === 400) {
        const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
          email: 'admin@africa-export.com',
          password: 'admin123'
        });
        adminToken = loginResponse.data.data.token;
        adminId = loginResponse.data.data.user.id;
        console.log('✅ Admin connecté');
      } else {
        throw error;
      }
    }

    // 2. Créer un vendeur de test
    console.log('2. Création du vendeur de test...');
    let sellerToken, sellerId;
    
    try {
      const sellerResponse = await axios.post(`${BASE_URL}/auth/register`, {
        email: 'marie.diallo@test.com',
        password: 'password123',
        firstName: 'Marie',
        lastName: 'Diallo',
        role: 'seller',
        company: 'Diallo Export SARL'
      });
      sellerToken = sellerResponse.data.data.token;
      sellerId = sellerResponse.data.data.user.id;
      console.log('✅ Vendeur créé:', sellerResponse.data.data.user.firstName);
    } catch (error) {
      if (error.response?.status === 400) {
        const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
          email: 'marie.diallo@test.com',
          password: 'password123'
        });
        sellerToken = loginResponse.data.data.token;
        sellerId = loginResponse.data.data.user.id;
        console.log('✅ Vendeur connecté:', loginResponse.data.data.user.firstName);
      } else {
        throw error;
      }
    }

    // 3. Récupérer tous les produits
    console.log('3. Récupération des produits...');
    const productsResponse = await axios.get(`${BASE_URL}/products`);
    const products = productsResponse.data.data;
    console.log(`✅ ${products.length} produits trouvés`);

    // 4. Créer de nouveaux produits avec vendeur
    console.log('4. Création de nouveaux produits avec vendeur...');
    
    const newProducts = [
      {
        name: 'Riz Jasmin Premium',
        description: 'Riz jasmin de qualité supérieure, parfait pour l\'export vers l\'Europe et l\'Amérique',
        price: 850,
        category: 'cereals',
        images: ['https://via.placeholder.com/400x300/4ade80/ffffff?text=Riz+Jasmin']
      },
      {
        name: 'Mil Rouge Bio',
        description: 'Mil rouge biologique cultivé au Sénégal selon les méthodes traditionnelles',
        price: 650,
        category: 'cereals', 
        images: ['https://via.placeholder.com/400x300/f59e0b/ffffff?text=Mil+Rouge']
      },
      {
        name: 'Arachides Grillées',
        description: 'Arachides grillées de première qualité, idéales pour l\'export',
        price: 750,
        category: 'legumes',
        images: ['https://via.placeholder.com/400x300/ef4444/ffffff?text=Arachides']
      }
    ];

    for (const productData of newProducts) {
      try {
        const response = await axios.post(
          `${BASE_URL}/products`,
          productData,
          { headers: { Authorization: `Bearer ${sellerToken}` } }
        );
        console.log('✅ Nouveau produit créé:', response.data.data.name);
      } catch (error) {
        console.log('⚠️ Erreur:', productData.name, error.response?.data?.message || error.message);
      }
    }

    // 5. Vérifier les nouveaux produits
    console.log('\n5. Vérification finale...');
    const finalResponse = await axios.get(`${BASE_URL}/products`);
    const finalProducts = finalResponse.data.data;
    
    console.log(`✅ Total produits: ${finalProducts.length}`);
    finalProducts.forEach(product => {
      const sellerInfo = product.seller?.firstName 
        ? `${product.seller.firstName} ${product.seller.lastName}` 
        : 'Pas de vendeur';
      console.log(`- ${product.name} (Vendeur: ${sellerInfo})`);
    });

    console.log('\n🎉 Correction terminée !');
    console.log('🌐 Testez sur: http://localhost:3000/products');
    console.log('💬 Les nouveaux produits ont des boutons de chat fonctionnels');

  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
  }
}

fixProductsSeller();