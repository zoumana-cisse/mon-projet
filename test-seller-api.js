const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

async function testSellerAPI() {
  try {
    console.log('🏪 Test de l\'API vendeur...\n');

    // 1. Connexion vendeur
    console.log('1. Connexion du vendeur...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: 'jean.vendeur@test.com',
      password: 'password123'
    });

    const sellerToken = loginResponse.data.data.token;
    const sellerId = loginResponse.data.data.user.id;
    console.log('✅ Vendeur connecté:', loginResponse.data.data.user.firstName);
    console.log('   ID vendeur:', sellerId);

    // 2. Test création d'un produit
    console.log('\n2. Création d\'un produit de test...');
    const productData = {
      name: 'Test Produit Vendeur',
      description: 'Produit de test pour vérifier l\'affichage',
      category: 'cereals',
      origin: 'Sénégal',
      price: 1000,
      stock: 10,
      unit: 'kg',
      minOrder: 1,
      isAvailable: true,
      images: ['/images/product-placeholder.svg']
    };

    const createResponse = await axios.post(`${API_BASE_URL}/products`, productData, {
      headers: { 
        Authorization: `Bearer ${sellerToken}`,
        'Content-Type': 'application/json'
      }
    });

    console.log('✅ Produit créé:');
    console.log('   ID:', createResponse.data.data._id);
    console.log('   Nom:', createResponse.data.data.name);
    console.log('   Vendeur ID:', createResponse.data.data.seller);

    // 3. Test récupération des produits du vendeur
    console.log('\n3. Récupération des produits du vendeur...');
    try {
      const sellerProductsResponse = await axios.get(`${API_BASE_URL}/seller/products`, {
        headers: { Authorization: `Bearer ${sellerToken}` }
      });

      console.log('✅ Produits du vendeur récupérés:');
      console.log('   Nombre total:', sellerProductsResponse.data.data.length);
      
      sellerProductsResponse.data.data.forEach((product, index) => {
        console.log(`   ${index + 1}. ${product.name} - ${product.price} FCFA - Stock: ${product.stock} ${product.unit}`);
        console.log(`      ID: ${product._id}`);
        console.log(`      Statut: ${product.status}`);
        console.log(`      Disponible: ${product.isAvailable}`);
      });

    } catch (error) {
      console.log('❌ Erreur lors de la récupération des produits du vendeur:');
      console.log('   Status:', error.response?.status);
      console.log('   Message:', error.response?.data?.message);
      console.log('   URL:', error.config?.url);
    }

    // 4. Test récupération de tous les produits (pour comparaison)
    console.log('\n4. Récupération de tous les produits...');
    try {
      const allProductsResponse = await axios.get(`${API_BASE_URL}/products`);
      
      console.log('✅ Tous les produits:');
      console.log('   Nombre total:', allProductsResponse.data.data.length);
      
      const sellerProducts = allProductsResponse.data.data.filter(p => p.seller._id === sellerId);
      console.log('   Produits de ce vendeur dans la liste générale:', sellerProducts.length);
      
      sellerProducts.forEach((product, index) => {
        console.log(`   ${index + 1}. ${product.name} - ${product.price} FCFA`);
      });

    } catch (error) {
      console.log('❌ Erreur lors de la récupération de tous les produits:');
      console.log('   Status:', error.response?.status);
      console.log('   Message:', error.response?.data?.message);
    }

  } catch (error) {
    console.error('❌ Erreur générale:', error.response?.data || error.message);
  }
}

testSellerAPI();

const API_BASE_URL = 'http://localhost:5000/api';

async function testSellerAPI() {
  try {
    console.log('🏪 Test de l\'API vendeur...\n');

    // 1. Connexion vendeur
    console.log('1. Connexion du vendeur...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: 'jean.vendeur@test.com',
      password: 'password123'
    });

    const sellerToken = loginResponse.data.data.token;
    const sellerId = loginResponse.data.data.user.id;
    console.log('✅ Vendeur connecté:', loginResponse.data.data.user.firstName);
    console.log('   ID vendeur:', sellerId);

    // 2. Test création d'un produit
    console.log('\n2. Création d\'un produit de test...');
    const productData = {
      name: 'Test Produit Vendeur',
      description: 'Produit de test pour vérifier l\'affichage',
      category: 'cereals',
      origin: 'Sénégal',
      price: 1000,
      stock: 10,
      unit: 'kg',
      minOrder: 1,
      isAvailable: true,
      images: ['/images/product-placeholder.svg']
    };

    const createResponse = await axios.post(`${API_BASE_URL}/products`, productData, {
      headers: { 
        Authorization: `Bearer ${sellerToken}`,
        'Content-Type': 'application/json'
      }
    });

    console.log('✅ Produit créé:');
    console.log('   ID:', createResponse.data.data._id);
    console.log('   Nom:', createResponse.data.data.name);
    console.log('   Vendeur ID:', createResponse.data.data.seller);

    // 3. Test récupération des produits du vendeur
    console.log('\n3. Récupération des produits du vendeur...');
    try {
      const sellerProductsResponse = await axios.get(`${API_BASE_URL}/seller/products`, {
        headers: { Authorization: `Bearer ${sellerToken}` }
      });

      console.log('✅ Produits du vendeur récupérés:');
      console.log('   Nombre total:', sellerProductsResponse.data.data.length);
      
      sellerProductsResponse.data.data.forEach((product, index) => {
        console.log(`   ${index + 1}. ${product.name} - ${product.price} FCFA - Stock: ${product.stock} ${product.unit}`);
        console.log(`      ID: ${product._id}`);
        console.log(`      Statut: ${product.status}`);
        console.log(`      Disponible: ${product.isAvailable}`);
      });

    } catch (error) {
      console.log('❌ Erreur lors de la récupération des produits du vendeur:');
      console.log('   Status:', error.response?.status);
      console.log('   Message:', error.response?.data?.message);
      console.log('   URL:', error.config?.url);
    }

    // 4. Test récupération de tous les produits (pour comparaison)
    console.log('\n4. Récupération de tous les produits...');
    try {
      const allProductsResponse = await axios.get(`${API_BASE_URL}/products`);
      
      console.log('✅ Tous les produits:');
      console.log('   Nombre total:', allProductsResponse.data.data.length);
      
      const sellerProducts = allProductsResponse.data.data.filter(p => p.seller._id === sellerId);
      console.log('   Produits de ce vendeur dans la liste générale:', sellerProducts.length);
      
      sellerProducts.forEach((product, index) => {
        console.log(`   ${index + 1}. ${product.name} - ${product.price} FCFA`);
      });

    } catch (error) {
      console.log('❌ Erreur lors de la récupération de tous les produits:');
      console.log('   Status:', error.response?.status);
      console.log('   Message:', error.response?.data?.message);
    }

  } catch (error) {
    console.error('❌ Erreur générale:', error.response?.data || error.message);
  }
}

testSellerAPI();



const API_BASE_URL = 'http://localhost:5000/api';

async function testSellerAPI() {
  try {
    console.log('🏪 Test de l\'API vendeur...\n');

    // 1. Connexion vendeur
    console.log('1. Connexion du vendeur...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: 'jean.vendeur@test.com',
      password: 'password123'
    });

    const sellerToken = loginResponse.data.data.token;
    const sellerId = loginResponse.data.data.user.id;
    console.log('✅ Vendeur connecté:', loginResponse.data.data.user.firstName);
    console.log('   ID vendeur:', sellerId);

    // 2. Test création d'un produit
    console.log('\n2. Création d\'un produit de test...');
    const productData = {
      name: 'Test Produit Vendeur',
      description: 'Produit de test pour vérifier l\'affichage',
      category: 'cereals',
      origin: 'Sénégal',
      price: 1000,
      stock: 10,
      unit: 'kg',
      minOrder: 1,
      isAvailable: true,
      images: ['/images/product-placeholder.svg']
    };

    const createResponse = await axios.post(`${API_BASE_URL}/products`, productData, {
      headers: { 
        Authorization: `Bearer ${sellerToken}`,
        'Content-Type': 'application/json'
      }
    });

    console.log('✅ Produit créé:');
    console.log('   ID:', createResponse.data.data._id);
    console.log('   Nom:', createResponse.data.data.name);
    console.log('   Vendeur ID:', createResponse.data.data.seller);

    // 3. Test récupération des produits du vendeur
    console.log('\n3. Récupération des produits du vendeur...');
    try {
      const sellerProductsResponse = await axios.get(`${API_BASE_URL}/seller/products`, {
        headers: { Authorization: `Bearer ${sellerToken}` }
      });

      console.log('✅ Produits du vendeur récupérés:');
      console.log('   Nombre total:', sellerProductsResponse.data.data.length);
      
      sellerProductsResponse.data.data.forEach((product, index) => {
        console.log(`   ${index + 1}. ${product.name} - ${product.price} FCFA - Stock: ${product.stock} ${product.unit}`);
        console.log(`      ID: ${product._id}`);
        console.log(`      Statut: ${product.status}`);
        console.log(`      Disponible: ${product.isAvailable}`);
      });

    } catch (error) {
      console.log('❌ Erreur lors de la récupération des produits du vendeur:');
      console.log('   Status:', error.response?.status);
      console.log('   Message:', error.response?.data?.message);
      console.log('   URL:', error.config?.url);
    }

    // 4. Test récupération de tous les produits (pour comparaison)
    console.log('\n4. Récupération de tous les produits...');
    try {
      const allProductsResponse = await axios.get(`${API_BASE_URL}/products`);
      
      console.log('✅ Tous les produits:');
      console.log('   Nombre total:', allProductsResponse.data.data.length);
      
      const sellerProducts = allProductsResponse.data.data.filter(p => p.seller._id === sellerId);
      console.log('   Produits de ce vendeur dans la liste générale:', sellerProducts.length);
      
      sellerProducts.forEach((product, index) => {
        console.log(`   ${index + 1}. ${product.name} - ${product.price} FCFA`);
      });

    } catch (error) {
      console.log('❌ Erreur lors de la récupération de tous les produits:');
      console.log('   Status:', error.response?.status);
      console.log('   Message:', error.response?.data?.message);
    }

  } catch (error) {
    console.error('❌ Erreur générale:', error.response?.data || error.message);
  }
}

testSellerAPI();

const API_BASE_URL = 'http://localhost:5000/api';

async function testSellerAPI() {
  try {
    console.log('🏪 Test de l\'API vendeur...\n');

    // 1. Connexion vendeur
    console.log('1. Connexion du vendeur...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: 'jean.vendeur@test.com',
      password: 'password123'
    });

    const sellerToken = loginResponse.data.data.token;
    const sellerId = loginResponse.data.data.user.id;
    console.log('✅ Vendeur connecté:', loginResponse.data.data.user.firstName);
    console.log('   ID vendeur:', sellerId);

    // 2. Test création d'un produit
    console.log('\n2. Création d\'un produit de test...');
    const productData = {
      name: 'Test Produit Vendeur',
      description: 'Produit de test pour vérifier l\'affichage',
      category: 'cereals',
      origin: 'Sénégal',
      price: 1000,
      stock: 10,
      unit: 'kg',
      minOrder: 1,
      isAvailable: true,
      images: ['/images/product-placeholder.svg']
    };

    const createResponse = await axios.post(`${API_BASE_URL}/products`, productData, {
      headers: { 
        Authorization: `Bearer ${sellerToken}`,
        'Content-Type': 'application/json'
      }
    });

    console.log('✅ Produit créé:');
    console.log('   ID:', createResponse.data.data._id);
    console.log('   Nom:', createResponse.data.data.name);
    console.log('   Vendeur ID:', createResponse.data.data.seller);

    // 3. Test récupération des produits du vendeur
    console.log('\n3. Récupération des produits du vendeur...');
    try {
      const sellerProductsResponse = await axios.get(`${API_BASE_URL}/seller/products`, {
        headers: { Authorization: `Bearer ${sellerToken}` }
      });

      console.log('✅ Produits du vendeur récupérés:');
      console.log('   Nombre total:', sellerProductsResponse.data.data.length);
      
      sellerProductsResponse.data.data.forEach((product, index) => {
        console.log(`   ${index + 1}. ${product.name} - ${product.price} FCFA - Stock: ${product.stock} ${product.unit}`);
        console.log(`      ID: ${product._id}`);
        console.log(`      Statut: ${product.status}`);
        console.log(`      Disponible: ${product.isAvailable}`);
      });

    } catch (error) {
      console.log('❌ Erreur lors de la récupération des produits du vendeur:');
      console.log('   Status:', error.response?.status);
      console.log('   Message:', error.response?.data?.message);
      console.log('   URL:', error.config?.url);
    }

    // 4. Test récupération de tous les produits (pour comparaison)
    console.log('\n4. Récupération de tous les produits...');
    try {
      const allProductsResponse = await axios.get(`${API_BASE_URL}/products`);
      
      console.log('✅ Tous les produits:');
      console.log('   Nombre total:', allProductsResponse.data.data.length);
      
      const sellerProducts = allProductsResponse.data.data.filter(p => p.seller._id === sellerId);
      console.log('   Produits de ce vendeur dans la liste générale:', sellerProducts.length);
      
      sellerProducts.forEach((product, index) => {
        console.log(`   ${index + 1}. ${product.name} - ${product.price} FCFA`);
      });

    } catch (error) {
      console.log('❌ Erreur lors de la récupération de tous les produits:');
      console.log('   Status:', error.response?.status);
      console.log('   Message:', error.response?.data?.message);
    }

  } catch (error) {
    console.error('❌ Erreur générale:', error.response?.data || error.message);
  }
}

testSellerAPI();







const API_BASE_URL = 'http://localhost:5000/api';

async function testSellerAPI() {
  try {
    console.log('🏪 Test de l\'API vendeur...\n');

    // 1. Connexion vendeur
    console.log('1. Connexion du vendeur...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: 'jean.vendeur@test.com',
      password: 'password123'
    });

    const sellerToken = loginResponse.data.data.token;
    const sellerId = loginResponse.data.data.user.id;
    console.log('✅ Vendeur connecté:', loginResponse.data.data.user.firstName);
    console.log('   ID vendeur:', sellerId);

    // 2. Test création d'un produit
    console.log('\n2. Création d\'un produit de test...');
    const productData = {
      name: 'Test Produit Vendeur',
      description: 'Produit de test pour vérifier l\'affichage',
      category: 'cereals',
      origin: 'Sénégal',
      price: 1000,
      stock: 10,
      unit: 'kg',
      minOrder: 1,
      isAvailable: true,
      images: ['/images/product-placeholder.svg']
    };

    const createResponse = await axios.post(`${API_BASE_URL}/products`, productData, {
      headers: { 
        Authorization: `Bearer ${sellerToken}`,
        'Content-Type': 'application/json'
      }
    });

    console.log('✅ Produit créé:');
    console.log('   ID:', createResponse.data.data._id);
    console.log('   Nom:', createResponse.data.data.name);
    console.log('   Vendeur ID:', createResponse.data.data.seller);

    // 3. Test récupération des produits du vendeur
    console.log('\n3. Récupération des produits du vendeur...');
    try {
      const sellerProductsResponse = await axios.get(`${API_BASE_URL}/seller/products`, {
        headers: { Authorization: `Bearer ${sellerToken}` }
      });

      console.log('✅ Produits du vendeur récupérés:');
      console.log('   Nombre total:', sellerProductsResponse.data.data.length);
      
      sellerProductsResponse.data.data.forEach((product, index) => {
        console.log(`   ${index + 1}. ${product.name} - ${product.price} FCFA - Stock: ${product.stock} ${product.unit}`);
        console.log(`      ID: ${product._id}`);
        console.log(`      Statut: ${product.status}`);
        console.log(`      Disponible: ${product.isAvailable}`);
      });

    } catch (error) {
      console.log('❌ Erreur lors de la récupération des produits du vendeur:');
      console.log('   Status:', error.response?.status);
      console.log('   Message:', error.response?.data?.message);
      console.log('   URL:', error.config?.url);
    }

    // 4. Test récupération de tous les produits (pour comparaison)
    console.log('\n4. Récupération de tous les produits...');
    try {
      const allProductsResponse = await axios.get(`${API_BASE_URL}/products`);
      
      console.log('✅ Tous les produits:');
      console.log('   Nombre total:', allProductsResponse.data.data.length);
      
      const sellerProducts = allProductsResponse.data.data.filter(p => p.seller._id === sellerId);
      console.log('   Produits de ce vendeur dans la liste générale:', sellerProducts.length);
      
      sellerProducts.forEach((product, index) => {
        console.log(`   ${index + 1}. ${product.name} - ${product.price} FCFA`);
      });

    } catch (error) {
      console.log('❌ Erreur lors de la récupération de tous les produits:');
      console.log('   Status:', error.response?.status);
      console.log('   Message:', error.response?.data?.message);
    }

  } catch (error) {
    console.error('❌ Erreur générale:', error.response?.data || error.message);
  }
}

testSellerAPI();

const API_BASE_URL = 'http://localhost:5000/api';

async function testSellerAPI() {
  try {
    console.log('🏪 Test de l\'API vendeur...\n');

    // 1. Connexion vendeur
    console.log('1. Connexion du vendeur...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: 'jean.vendeur@test.com',
      password: 'password123'
    });

    const sellerToken = loginResponse.data.data.token;
    const sellerId = loginResponse.data.data.user.id;
    console.log('✅ Vendeur connecté:', loginResponse.data.data.user.firstName);
    console.log('   ID vendeur:', sellerId);

    // 2. Test création d'un produit
    console.log('\n2. Création d\'un produit de test...');
    const productData = {
      name: 'Test Produit Vendeur',
      description: 'Produit de test pour vérifier l\'affichage',
      category: 'cereals',
      origin: 'Sénégal',
      price: 1000,
      stock: 10,
      unit: 'kg',
      minOrder: 1,
      isAvailable: true,
      images: ['/images/product-placeholder.svg']
    };

    const createResponse = await axios.post(`${API_BASE_URL}/products`, productData, {
      headers: { 
        Authorization: `Bearer ${sellerToken}`,
        'Content-Type': 'application/json'
      }
    });

    console.log('✅ Produit créé:');
    console.log('   ID:', createResponse.data.data._id);
    console.log('   Nom:', createResponse.data.data.name);
    console.log('   Vendeur ID:', createResponse.data.data.seller);

    // 3. Test récupération des produits du vendeur
    console.log('\n3. Récupération des produits du vendeur...');
    try {
      const sellerProductsResponse = await axios.get(`${API_BASE_URL}/seller/products`, {
        headers: { Authorization: `Bearer ${sellerToken}` }
      });

      console.log('✅ Produits du vendeur récupérés:');
      console.log('   Nombre total:', sellerProductsResponse.data.data.length);
      
      sellerProductsResponse.data.data.forEach((product, index) => {
        console.log(`   ${index + 1}. ${product.name} - ${product.price} FCFA - Stock: ${product.stock} ${product.unit}`);
        console.log(`      ID: ${product._id}`);
        console.log(`      Statut: ${product.status}`);
        console.log(`      Disponible: ${product.isAvailable}`);
      });

    } catch (error) {
      console.log('❌ Erreur lors de la récupération des produits du vendeur:');
      console.log('   Status:', error.response?.status);
      console.log('   Message:', error.response?.data?.message);
      console.log('   URL:', error.config?.url);
    }

    // 4. Test récupération de tous les produits (pour comparaison)
    console.log('\n4. Récupération de tous les produits...');
    try {
      const allProductsResponse = await axios.get(`${API_BASE_URL}/products`);
      
      console.log('✅ Tous les produits:');
      console.log('   Nombre total:', allProductsResponse.data.data.length);
      
      const sellerProducts = allProductsResponse.data.data.filter(p => p.seller._id === sellerId);
      console.log('   Produits de ce vendeur dans la liste générale:', sellerProducts.length);
      
      sellerProducts.forEach((product, index) => {
        console.log(`   ${index + 1}. ${product.name} - ${product.price} FCFA`);
      });

    } catch (error) {
      console.log('❌ Erreur lors de la récupération de tous les produits:');
      console.log('   Status:', error.response?.status);
      console.log('   Message:', error.response?.data?.message);
    }

  } catch (error) {
    console.error('❌ Erreur générale:', error.response?.data || error.message);
  }
}

testSellerAPI();



const API_BASE_URL = 'http://localhost:5000/api';

async function testSellerAPI() {
  try {
    console.log('🏪 Test de l\'API vendeur...\n');

    // 1. Connexion vendeur
    console.log('1. Connexion du vendeur...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: 'jean.vendeur@test.com',
      password: 'password123'
    });

    const sellerToken = loginResponse.data.data.token;
    const sellerId = loginResponse.data.data.user.id;
    console.log('✅ Vendeur connecté:', loginResponse.data.data.user.firstName);
    console.log('   ID vendeur:', sellerId);

    // 2. Test création d'un produit
    console.log('\n2. Création d\'un produit de test...');
    const productData = {
      name: 'Test Produit Vendeur',
      description: 'Produit de test pour vérifier l\'affichage',
      category: 'cereals',
      origin: 'Sénégal',
      price: 1000,
      stock: 10,
      unit: 'kg',
      minOrder: 1,
      isAvailable: true,
      images: ['/images/product-placeholder.svg']
    };

    const createResponse = await axios.post(`${API_BASE_URL}/products`, productData, {
      headers: { 
        Authorization: `Bearer ${sellerToken}`,
        'Content-Type': 'application/json'
      }
    });

    console.log('✅ Produit créé:');
    console.log('   ID:', createResponse.data.data._id);
    console.log('   Nom:', createResponse.data.data.name);
    console.log('   Vendeur ID:', createResponse.data.data.seller);

    // 3. Test récupération des produits du vendeur
    console.log('\n3. Récupération des produits du vendeur...');
    try {
      const sellerProductsResponse = await axios.get(`${API_BASE_URL}/seller/products`, {
        headers: { Authorization: `Bearer ${sellerToken}` }
      });

      console.log('✅ Produits du vendeur récupérés:');
      console.log('   Nombre total:', sellerProductsResponse.data.data.length);
      
      sellerProductsResponse.data.data.forEach((product, index) => {
        console.log(`   ${index + 1}. ${product.name} - ${product.price} FCFA - Stock: ${product.stock} ${product.unit}`);
        console.log(`      ID: ${product._id}`);
        console.log(`      Statut: ${product.status}`);
        console.log(`      Disponible: ${product.isAvailable}`);
      });

    } catch (error) {
      console.log('❌ Erreur lors de la récupération des produits du vendeur:');
      console.log('   Status:', error.response?.status);
      console.log('   Message:', error.response?.data?.message);
      console.log('   URL:', error.config?.url);
    }

    // 4. Test récupération de tous les produits (pour comparaison)
    console.log('\n4. Récupération de tous les produits...');
    try {
      const allProductsResponse = await axios.get(`${API_BASE_URL}/products`);
      
      console.log('✅ Tous les produits:');
      console.log('   Nombre total:', allProductsResponse.data.data.length);
      
      const sellerProducts = allProductsResponse.data.data.filter(p => p.seller._id === sellerId);
      console.log('   Produits de ce vendeur dans la liste générale:', sellerProducts.length);
      
      sellerProducts.forEach((product, index) => {
        console.log(`   ${index + 1}. ${product.name} - ${product.price} FCFA`);
      });

    } catch (error) {
      console.log('❌ Erreur lors de la récupération de tous les produits:');
      console.log('   Status:', error.response?.status);
      console.log('   Message:', error.response?.data?.message);
    }

  } catch (error) {
    console.error('❌ Erreur générale:', error.response?.data || error.message);
  }
}

testSellerAPI();

const API_BASE_URL = 'http://localhost:5000/api';

async function testSellerAPI() {
  try {
    console.log('🏪 Test de l\'API vendeur...\n');

    // 1. Connexion vendeur
    console.log('1. Connexion du vendeur...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: 'jean.vendeur@test.com',
      password: 'password123'
    });

    const sellerToken = loginResponse.data.data.token;
    const sellerId = loginResponse.data.data.user.id;
    console.log('✅ Vendeur connecté:', loginResponse.data.data.user.firstName);
    console.log('   ID vendeur:', sellerId);

    // 2. Test création d'un produit
    console.log('\n2. Création d\'un produit de test...');
    const productData = {
      name: 'Test Produit Vendeur',
      description: 'Produit de test pour vérifier l\'affichage',
      category: 'cereals',
      origin: 'Sénégal',
      price: 1000,
      stock: 10,
      unit: 'kg',
      minOrder: 1,
      isAvailable: true,
      images: ['/images/product-placeholder.svg']
    };

    const createResponse = await axios.post(`${API_BASE_URL}/products`, productData, {
      headers: { 
        Authorization: `Bearer ${sellerToken}`,
        'Content-Type': 'application/json'
      }
    });

    console.log('✅ Produit créé:');
    console.log('   ID:', createResponse.data.data._id);
    console.log('   Nom:', createResponse.data.data.name);
    console.log('   Vendeur ID:', createResponse.data.data.seller);

    // 3. Test récupération des produits du vendeur
    console.log('\n3. Récupération des produits du vendeur...');
    try {
      const sellerProductsResponse = await axios.get(`${API_BASE_URL}/seller/products`, {
        headers: { Authorization: `Bearer ${sellerToken}` }
      });

      console.log('✅ Produits du vendeur récupérés:');
      console.log('   Nombre total:', sellerProductsResponse.data.data.length);
      
      sellerProductsResponse.data.data.forEach((product, index) => {
        console.log(`   ${index + 1}. ${product.name} - ${product.price} FCFA - Stock: ${product.stock} ${product.unit}`);
        console.log(`      ID: ${product._id}`);
        console.log(`      Statut: ${product.status}`);
        console.log(`      Disponible: ${product.isAvailable}`);
      });

    } catch (error) {
      console.log('❌ Erreur lors de la récupération des produits du vendeur:');
      console.log('   Status:', error.response?.status);
      console.log('   Message:', error.response?.data?.message);
      console.log('   URL:', error.config?.url);
    }

    // 4. Test récupération de tous les produits (pour comparaison)
    console.log('\n4. Récupération de tous les produits...');
    try {
      const allProductsResponse = await axios.get(`${API_BASE_URL}/products`);
      
      console.log('✅ Tous les produits:');
      console.log('   Nombre total:', allProductsResponse.data.data.length);
      
      const sellerProducts = allProductsResponse.data.data.filter(p => p.seller._id === sellerId);
      console.log('   Produits de ce vendeur dans la liste générale:', sellerProducts.length);
      
      sellerProducts.forEach((product, index) => {
        console.log(`   ${index + 1}. ${product.name} - ${product.price} FCFA`);
      });

    } catch (error) {
      console.log('❌ Erreur lors de la récupération de tous les produits:');
      console.log('   Status:', error.response?.status);
      console.log('   Message:', error.response?.data?.message);
    }

  } catch (error) {
    console.error('❌ Erreur générale:', error.response?.data || error.message);
  }
}

testSellerAPI();














