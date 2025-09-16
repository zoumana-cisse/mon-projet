const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

async function testProductCRUD() {
  try {
    console.log('🛠️ Test des opérations CRUD sur les produits...\n');

    // 1. Connexion en tant que vendeur
    console.log('1. Connexion en tant que vendeur...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: 'vendeur@test.com',
      password: 'password123'
    });

    const token = loginResponse.data.token;
    console.log('✅ Connexion réussie');

    const headers = {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };

    // 2. Créer un produit de test
    console.log('\n2. Création d\'un produit de test...');
    const productData = {
      name: 'Produit Test CRUD',
      description: 'Produit pour tester les opérations CRUD',
      price: 15.99,
      originalPrice: 19.99,
      category: 'cereals',
      subcategory: 'rice',
      origin: 'Sénégal',
      stock: 100,
      unit: 'kg',
      minOrder: 5,
      images: ['https://example.com/image.jpg'],
      specifications: {
        weight: '1kg',
        color: 'Blanc'
      },
      tags: ['test', 'crud', 'premium']
    };

    const createResponse = await axios.post(`${API_BASE_URL}/seller/products`, productData, { headers });
    const productId = createResponse.data.data._id;
    console.log(`✅ Produit créé avec l'ID: ${productId}`);

    // 3. Récupérer les produits du vendeur
    console.log('\n3. Récupération des produits du vendeur...');
    const getProductsResponse = await axios.get(`${API_BASE_URL}/seller/products`, { headers });
    console.log(`✅ ${getProductsResponse.data.data.length} produits trouvés`);

    // 4. Modifier le produit
    console.log('\n4. Modification du produit...');
    const updateData = {
      name: 'Produit Test CRUD - Modifié',
      description: 'Produit modifié pour tester les opérations CRUD',
      price: 18.99,
      originalPrice: 22.99,
      stock: 150
    };

    const updateResponse = await axios.put(`${API_BASE_URL}/seller/products/${productId}`, updateData, { headers });
    console.log('✅ Produit modifié avec succès');
    console.log('Nouveau nom:', updateResponse.data.data.name);
    console.log('Nouveau prix:', updateResponse.data.data.price);

    // 5. Tester la désactivation/activation
    console.log('\n5. Test de désactivation du produit...');
    const toggleResponse = await axios.put(`${API_BASE_URL}/seller/products/${productId}`, {
      isAvailable: false
    }, { headers });
    console.log('✅ Produit désactivé:', toggleResponse.data.data.isAvailable);

    // 6. Réactiver le produit
    console.log('\n6. Réactivation du produit...');
    const reactivateResponse = await axios.put(`${API_BASE_URL}/seller/products/${productId}`, {
      isAvailable: true
    }, { headers });
    console.log('✅ Produit réactivé:', reactivateResponse.data.data.isAvailable);

    // 7. Supprimer le produit
    console.log('\n7. Suppression du produit...');
    const deleteResponse = await axios.delete(`${API_BASE_URL}/seller/products/${productId}`, { headers });
    console.log('✅ Produit supprimé avec succès');

    // 8. Vérifier que le produit a été supprimé
    console.log('\n8. Vérification de la suppression...');
    const verifyResponse = await axios.get(`${API_BASE_URL}/seller/products`, { headers });
    const productStillExists = verifyResponse.data.data.find(p => p._id === productId);
    
    if (productStillExists) {
      console.log('❌ Le produit existe encore après suppression');
    } else {
      console.log('✅ Le produit a été correctement supprimé');
    }

    console.log('\n🎉 Test des opérations CRUD terminé avec succès !');

  } catch (error) {
    console.error('❌ Erreur lors du test CRUD:', error.response ? error.response.data : error.message);
  }
}

testProductCRUD();

