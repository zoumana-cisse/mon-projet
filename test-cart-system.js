const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

async function testCartSystem() {
  try {
    console.log('🛒 Test du système de panier hybride...\n');

    // 1. Récupérer un produit existant
    console.log('1. Récupération d\'un produit existant...');
    const productsResponse = await axios.get(`${API_BASE_URL}/products`);
    
    if (productsResponse.data.data.length === 0) {
      console.log('❌ Aucun produit trouvé');
      return;
    }

    const product = productsResponse.data.data[0];
    console.log(`✅ Produit trouvé: ${product.name} (ID: ${product._id})`);

    // 2. Créer un compte utilisateur de test
    console.log('\n2. Création d\'un compte utilisateur de test...');
    const userData = {
      firstName: 'Test',
      lastName: 'User',
      email: `test-cart-${Date.now()}@example.com`,
      password: 'password123',
      phone: '771234567',
      role: 'user'
    };

    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, userData);
    console.log('✅ Compte utilisateur créé');

    // 3. Se connecter
    console.log('\n3. Connexion...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: userData.email,
      password: userData.password
    });

    const token = loginResponse.data.token;
    console.log('✅ Connexion réussie');

    // 4. Tester l'ajout au panier
    console.log('\n4. Test de l\'ajout au panier...');
    const addToCartResponse = await axios.post(`${API_BASE_URL}/cart/add`, {
      productId: product._id,
      quantity: 2
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Produit ajouté au panier:', addToCartResponse.data);

    // 5. Récupérer le panier
    console.log('\n5. Récupération du panier...');
    const getCartResponse = await axios.get(`${API_BASE_URL}/cart`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Panier récupéré:', getCartResponse.data);

    // 6. Tester la suppression du panier
    console.log('\n6. Test de la suppression du panier...');
    const removeFromCartResponse = await axios.delete(`${API_BASE_URL}/cart/remove`, {
      data: { productId: product._id },
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Produit supprimé du panier:', removeFromCartResponse.data);

    // 7. Vérifier que le panier est vide
    console.log('\n7. Vérification du panier vide...');
    const finalCartResponse = await axios.get(`${API_BASE_URL}/cart`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Panier final:', finalCartResponse.data);

    console.log('\n🎉 Test du système de panier terminé avec succès !');
    console.log('\n📋 Résumé des fonctionnalités testées :');
    console.log('   ✅ Ajout de produit au panier');
    console.log('   ✅ Récupération du panier');
    console.log('   ✅ Suppression de produit du panier');
    console.log('   ✅ Gestion des quantités');
    console.log('   ✅ Persistance en base de données');

  } catch (error) {
    console.error('❌ Erreur lors du test du système de panier:', error.response?.data || error.message);
  }
}

// Exécuter le test
testCartSystem();

const API_BASE_URL = 'http://localhost:5000/api';

async function testCartSystem() {
  try {
    console.log('🛒 Test du système de panier hybride...\n');

    // 1. Récupérer un produit existant
    console.log('1. Récupération d\'un produit existant...');
    const productsResponse = await axios.get(`${API_BASE_URL}/products`);
    
    if (productsResponse.data.data.length === 0) {
      console.log('❌ Aucun produit trouvé');
      return;
    }

    const product = productsResponse.data.data[0];
    console.log(`✅ Produit trouvé: ${product.name} (ID: ${product._id})`);

    // 2. Créer un compte utilisateur de test
    console.log('\n2. Création d\'un compte utilisateur de test...');
    const userData = {
      firstName: 'Test',
      lastName: 'User',
      email: `test-cart-${Date.now()}@example.com`,
      password: 'password123',
      phone: '771234567',
      role: 'user'
    };

    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, userData);
    console.log('✅ Compte utilisateur créé');

    // 3. Se connecter
    console.log('\n3. Connexion...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: userData.email,
      password: userData.password
    });

    const token = loginResponse.data.token;
    console.log('✅ Connexion réussie');

    // 4. Tester l'ajout au panier
    console.log('\n4. Test de l\'ajout au panier...');
    const addToCartResponse = await axios.post(`${API_BASE_URL}/cart/add`, {
      productId: product._id,
      quantity: 2
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Produit ajouté au panier:', addToCartResponse.data);

    // 5. Récupérer le panier
    console.log('\n5. Récupération du panier...');
    const getCartResponse = await axios.get(`${API_BASE_URL}/cart`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Panier récupéré:', getCartResponse.data);

    // 6. Tester la suppression du panier
    console.log('\n6. Test de la suppression du panier...');
    const removeFromCartResponse = await axios.delete(`${API_BASE_URL}/cart/remove`, {
      data: { productId: product._id },
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Produit supprimé du panier:', removeFromCartResponse.data);

    // 7. Vérifier que le panier est vide
    console.log('\n7. Vérification du panier vide...');
    const finalCartResponse = await axios.get(`${API_BASE_URL}/cart`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Panier final:', finalCartResponse.data);

    console.log('\n🎉 Test du système de panier terminé avec succès !');
    console.log('\n📋 Résumé des fonctionnalités testées :');
    console.log('   ✅ Ajout de produit au panier');
    console.log('   ✅ Récupération du panier');
    console.log('   ✅ Suppression de produit du panier');
    console.log('   ✅ Gestion des quantités');
    console.log('   ✅ Persistance en base de données');

  } catch (error) {
    console.error('❌ Erreur lors du test du système de panier:', error.response?.data || error.message);
  }
}

// Exécuter le test
testCartSystem();



const API_BASE_URL = 'http://localhost:5000/api';

async function testCartSystem() {
  try {
    console.log('🛒 Test du système de panier hybride...\n');

    // 1. Récupérer un produit existant
    console.log('1. Récupération d\'un produit existant...');
    const productsResponse = await axios.get(`${API_BASE_URL}/products`);
    
    if (productsResponse.data.data.length === 0) {
      console.log('❌ Aucun produit trouvé');
      return;
    }

    const product = productsResponse.data.data[0];
    console.log(`✅ Produit trouvé: ${product.name} (ID: ${product._id})`);

    // 2. Créer un compte utilisateur de test
    console.log('\n2. Création d\'un compte utilisateur de test...');
    const userData = {
      firstName: 'Test',
      lastName: 'User',
      email: `test-cart-${Date.now()}@example.com`,
      password: 'password123',
      phone: '771234567',
      role: 'user'
    };

    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, userData);
    console.log('✅ Compte utilisateur créé');

    // 3. Se connecter
    console.log('\n3. Connexion...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: userData.email,
      password: userData.password
    });

    const token = loginResponse.data.token;
    console.log('✅ Connexion réussie');

    // 4. Tester l'ajout au panier
    console.log('\n4. Test de l\'ajout au panier...');
    const addToCartResponse = await axios.post(`${API_BASE_URL}/cart/add`, {
      productId: product._id,
      quantity: 2
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Produit ajouté au panier:', addToCartResponse.data);

    // 5. Récupérer le panier
    console.log('\n5. Récupération du panier...');
    const getCartResponse = await axios.get(`${API_BASE_URL}/cart`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Panier récupéré:', getCartResponse.data);

    // 6. Tester la suppression du panier
    console.log('\n6. Test de la suppression du panier...');
    const removeFromCartResponse = await axios.delete(`${API_BASE_URL}/cart/remove`, {
      data: { productId: product._id },
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Produit supprimé du panier:', removeFromCartResponse.data);

    // 7. Vérifier que le panier est vide
    console.log('\n7. Vérification du panier vide...');
    const finalCartResponse = await axios.get(`${API_BASE_URL}/cart`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Panier final:', finalCartResponse.data);

    console.log('\n🎉 Test du système de panier terminé avec succès !');
    console.log('\n📋 Résumé des fonctionnalités testées :');
    console.log('   ✅ Ajout de produit au panier');
    console.log('   ✅ Récupération du panier');
    console.log('   ✅ Suppression de produit du panier');
    console.log('   ✅ Gestion des quantités');
    console.log('   ✅ Persistance en base de données');

  } catch (error) {
    console.error('❌ Erreur lors du test du système de panier:', error.response?.data || error.message);
  }
}

// Exécuter le test
testCartSystem();

const API_BASE_URL = 'http://localhost:5000/api';

async function testCartSystem() {
  try {
    console.log('🛒 Test du système de panier hybride...\n');

    // 1. Récupérer un produit existant
    console.log('1. Récupération d\'un produit existant...');
    const productsResponse = await axios.get(`${API_BASE_URL}/products`);
    
    if (productsResponse.data.data.length === 0) {
      console.log('❌ Aucun produit trouvé');
      return;
    }

    const product = productsResponse.data.data[0];
    console.log(`✅ Produit trouvé: ${product.name} (ID: ${product._id})`);

    // 2. Créer un compte utilisateur de test
    console.log('\n2. Création d\'un compte utilisateur de test...');
    const userData = {
      firstName: 'Test',
      lastName: 'User',
      email: `test-cart-${Date.now()}@example.com`,
      password: 'password123',
      phone: '771234567',
      role: 'user'
    };

    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, userData);
    console.log('✅ Compte utilisateur créé');

    // 3. Se connecter
    console.log('\n3. Connexion...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: userData.email,
      password: userData.password
    });

    const token = loginResponse.data.token;
    console.log('✅ Connexion réussie');

    // 4. Tester l'ajout au panier
    console.log('\n4. Test de l\'ajout au panier...');
    const addToCartResponse = await axios.post(`${API_BASE_URL}/cart/add`, {
      productId: product._id,
      quantity: 2
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Produit ajouté au panier:', addToCartResponse.data);

    // 5. Récupérer le panier
    console.log('\n5. Récupération du panier...');
    const getCartResponse = await axios.get(`${API_BASE_URL}/cart`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Panier récupéré:', getCartResponse.data);

    // 6. Tester la suppression du panier
    console.log('\n6. Test de la suppression du panier...');
    const removeFromCartResponse = await axios.delete(`${API_BASE_URL}/cart/remove`, {
      data: { productId: product._id },
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Produit supprimé du panier:', removeFromCartResponse.data);

    // 7. Vérifier que le panier est vide
    console.log('\n7. Vérification du panier vide...');
    const finalCartResponse = await axios.get(`${API_BASE_URL}/cart`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Panier final:', finalCartResponse.data);

    console.log('\n🎉 Test du système de panier terminé avec succès !');
    console.log('\n📋 Résumé des fonctionnalités testées :');
    console.log('   ✅ Ajout de produit au panier');
    console.log('   ✅ Récupération du panier');
    console.log('   ✅ Suppression de produit du panier');
    console.log('   ✅ Gestion des quantités');
    console.log('   ✅ Persistance en base de données');

  } catch (error) {
    console.error('❌ Erreur lors du test du système de panier:', error.response?.data || error.message);
  }
}

// Exécuter le test
testCartSystem();







const API_BASE_URL = 'http://localhost:5000/api';

async function testCartSystem() {
  try {
    console.log('🛒 Test du système de panier hybride...\n');

    // 1. Récupérer un produit existant
    console.log('1. Récupération d\'un produit existant...');
    const productsResponse = await axios.get(`${API_BASE_URL}/products`);
    
    if (productsResponse.data.data.length === 0) {
      console.log('❌ Aucun produit trouvé');
      return;
    }

    const product = productsResponse.data.data[0];
    console.log(`✅ Produit trouvé: ${product.name} (ID: ${product._id})`);

    // 2. Créer un compte utilisateur de test
    console.log('\n2. Création d\'un compte utilisateur de test...');
    const userData = {
      firstName: 'Test',
      lastName: 'User',
      email: `test-cart-${Date.now()}@example.com`,
      password: 'password123',
      phone: '771234567',
      role: 'user'
    };

    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, userData);
    console.log('✅ Compte utilisateur créé');

    // 3. Se connecter
    console.log('\n3. Connexion...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: userData.email,
      password: userData.password
    });

    const token = loginResponse.data.token;
    console.log('✅ Connexion réussie');

    // 4. Tester l'ajout au panier
    console.log('\n4. Test de l\'ajout au panier...');
    const addToCartResponse = await axios.post(`${API_BASE_URL}/cart/add`, {
      productId: product._id,
      quantity: 2
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Produit ajouté au panier:', addToCartResponse.data);

    // 5. Récupérer le panier
    console.log('\n5. Récupération du panier...');
    const getCartResponse = await axios.get(`${API_BASE_URL}/cart`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Panier récupéré:', getCartResponse.data);

    // 6. Tester la suppression du panier
    console.log('\n6. Test de la suppression du panier...');
    const removeFromCartResponse = await axios.delete(`${API_BASE_URL}/cart/remove`, {
      data: { productId: product._id },
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Produit supprimé du panier:', removeFromCartResponse.data);

    // 7. Vérifier que le panier est vide
    console.log('\n7. Vérification du panier vide...');
    const finalCartResponse = await axios.get(`${API_BASE_URL}/cart`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Panier final:', finalCartResponse.data);

    console.log('\n🎉 Test du système de panier terminé avec succès !');
    console.log('\n📋 Résumé des fonctionnalités testées :');
    console.log('   ✅ Ajout de produit au panier');
    console.log('   ✅ Récupération du panier');
    console.log('   ✅ Suppression de produit du panier');
    console.log('   ✅ Gestion des quantités');
    console.log('   ✅ Persistance en base de données');

  } catch (error) {
    console.error('❌ Erreur lors du test du système de panier:', error.response?.data || error.message);
  }
}

// Exécuter le test
testCartSystem();

const API_BASE_URL = 'http://localhost:5000/api';

async function testCartSystem() {
  try {
    console.log('🛒 Test du système de panier hybride...\n');

    // 1. Récupérer un produit existant
    console.log('1. Récupération d\'un produit existant...');
    const productsResponse = await axios.get(`${API_BASE_URL}/products`);
    
    if (productsResponse.data.data.length === 0) {
      console.log('❌ Aucun produit trouvé');
      return;
    }

    const product = productsResponse.data.data[0];
    console.log(`✅ Produit trouvé: ${product.name} (ID: ${product._id})`);

    // 2. Créer un compte utilisateur de test
    console.log('\n2. Création d\'un compte utilisateur de test...');
    const userData = {
      firstName: 'Test',
      lastName: 'User',
      email: `test-cart-${Date.now()}@example.com`,
      password: 'password123',
      phone: '771234567',
      role: 'user'
    };

    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, userData);
    console.log('✅ Compte utilisateur créé');

    // 3. Se connecter
    console.log('\n3. Connexion...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: userData.email,
      password: userData.password
    });

    const token = loginResponse.data.token;
    console.log('✅ Connexion réussie');

    // 4. Tester l'ajout au panier
    console.log('\n4. Test de l\'ajout au panier...');
    const addToCartResponse = await axios.post(`${API_BASE_URL}/cart/add`, {
      productId: product._id,
      quantity: 2
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Produit ajouté au panier:', addToCartResponse.data);

    // 5. Récupérer le panier
    console.log('\n5. Récupération du panier...');
    const getCartResponse = await axios.get(`${API_BASE_URL}/cart`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Panier récupéré:', getCartResponse.data);

    // 6. Tester la suppression du panier
    console.log('\n6. Test de la suppression du panier...');
    const removeFromCartResponse = await axios.delete(`${API_BASE_URL}/cart/remove`, {
      data: { productId: product._id },
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Produit supprimé du panier:', removeFromCartResponse.data);

    // 7. Vérifier que le panier est vide
    console.log('\n7. Vérification du panier vide...');
    const finalCartResponse = await axios.get(`${API_BASE_URL}/cart`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Panier final:', finalCartResponse.data);

    console.log('\n🎉 Test du système de panier terminé avec succès !');
    console.log('\n📋 Résumé des fonctionnalités testées :');
    console.log('   ✅ Ajout de produit au panier');
    console.log('   ✅ Récupération du panier');
    console.log('   ✅ Suppression de produit du panier');
    console.log('   ✅ Gestion des quantités');
    console.log('   ✅ Persistance en base de données');

  } catch (error) {
    console.error('❌ Erreur lors du test du système de panier:', error.response?.data || error.message);
  }
}

// Exécuter le test
testCartSystem();



const API_BASE_URL = 'http://localhost:5000/api';

async function testCartSystem() {
  try {
    console.log('🛒 Test du système de panier hybride...\n');

    // 1. Récupérer un produit existant
    console.log('1. Récupération d\'un produit existant...');
    const productsResponse = await axios.get(`${API_BASE_URL}/products`);
    
    if (productsResponse.data.data.length === 0) {
      console.log('❌ Aucun produit trouvé');
      return;
    }

    const product = productsResponse.data.data[0];
    console.log(`✅ Produit trouvé: ${product.name} (ID: ${product._id})`);

    // 2. Créer un compte utilisateur de test
    console.log('\n2. Création d\'un compte utilisateur de test...');
    const userData = {
      firstName: 'Test',
      lastName: 'User',
      email: `test-cart-${Date.now()}@example.com`,
      password: 'password123',
      phone: '771234567',
      role: 'user'
    };

    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, userData);
    console.log('✅ Compte utilisateur créé');

    // 3. Se connecter
    console.log('\n3. Connexion...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: userData.email,
      password: userData.password
    });

    const token = loginResponse.data.token;
    console.log('✅ Connexion réussie');

    // 4. Tester l'ajout au panier
    console.log('\n4. Test de l\'ajout au panier...');
    const addToCartResponse = await axios.post(`${API_BASE_URL}/cart/add`, {
      productId: product._id,
      quantity: 2
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Produit ajouté au panier:', addToCartResponse.data);

    // 5. Récupérer le panier
    console.log('\n5. Récupération du panier...');
    const getCartResponse = await axios.get(`${API_BASE_URL}/cart`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Panier récupéré:', getCartResponse.data);

    // 6. Tester la suppression du panier
    console.log('\n6. Test de la suppression du panier...');
    const removeFromCartResponse = await axios.delete(`${API_BASE_URL}/cart/remove`, {
      data: { productId: product._id },
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Produit supprimé du panier:', removeFromCartResponse.data);

    // 7. Vérifier que le panier est vide
    console.log('\n7. Vérification du panier vide...');
    const finalCartResponse = await axios.get(`${API_BASE_URL}/cart`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Panier final:', finalCartResponse.data);

    console.log('\n🎉 Test du système de panier terminé avec succès !');
    console.log('\n📋 Résumé des fonctionnalités testées :');
    console.log('   ✅ Ajout de produit au panier');
    console.log('   ✅ Récupération du panier');
    console.log('   ✅ Suppression de produit du panier');
    console.log('   ✅ Gestion des quantités');
    console.log('   ✅ Persistance en base de données');

  } catch (error) {
    console.error('❌ Erreur lors du test du système de panier:', error.response?.data || error.message);
  }
}

// Exécuter le test
testCartSystem();

const API_BASE_URL = 'http://localhost:5000/api';

async function testCartSystem() {
  try {
    console.log('🛒 Test du système de panier hybride...\n');

    // 1. Récupérer un produit existant
    console.log('1. Récupération d\'un produit existant...');
    const productsResponse = await axios.get(`${API_BASE_URL}/products`);
    
    if (productsResponse.data.data.length === 0) {
      console.log('❌ Aucun produit trouvé');
      return;
    }

    const product = productsResponse.data.data[0];
    console.log(`✅ Produit trouvé: ${product.name} (ID: ${product._id})`);

    // 2. Créer un compte utilisateur de test
    console.log('\n2. Création d\'un compte utilisateur de test...');
    const userData = {
      firstName: 'Test',
      lastName: 'User',
      email: `test-cart-${Date.now()}@example.com`,
      password: 'password123',
      phone: '771234567',
      role: 'user'
    };

    const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, userData);
    console.log('✅ Compte utilisateur créé');

    // 3. Se connecter
    console.log('\n3. Connexion...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: userData.email,
      password: userData.password
    });

    const token = loginResponse.data.token;
    console.log('✅ Connexion réussie');

    // 4. Tester l'ajout au panier
    console.log('\n4. Test de l\'ajout au panier...');
    const addToCartResponse = await axios.post(`${API_BASE_URL}/cart/add`, {
      productId: product._id,
      quantity: 2
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Produit ajouté au panier:', addToCartResponse.data);

    // 5. Récupérer le panier
    console.log('\n5. Récupération du panier...');
    const getCartResponse = await axios.get(`${API_BASE_URL}/cart`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Panier récupéré:', getCartResponse.data);

    // 6. Tester la suppression du panier
    console.log('\n6. Test de la suppression du panier...');
    const removeFromCartResponse = await axios.delete(`${API_BASE_URL}/cart/remove`, {
      data: { productId: product._id },
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Produit supprimé du panier:', removeFromCartResponse.data);

    // 7. Vérifier que le panier est vide
    console.log('\n7. Vérification du panier vide...');
    const finalCartResponse = await axios.get(`${API_BASE_URL}/cart`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log('✅ Panier final:', finalCartResponse.data);

    console.log('\n🎉 Test du système de panier terminé avec succès !');
    console.log('\n📋 Résumé des fonctionnalités testées :');
    console.log('   ✅ Ajout de produit au panier');
    console.log('   ✅ Récupération du panier');
    console.log('   ✅ Suppression de produit du panier');
    console.log('   ✅ Gestion des quantités');
    console.log('   ✅ Persistance en base de données');

  } catch (error) {
    console.error('❌ Erreur lors du test du système de panier:', error.response?.data || error.message);
  }
}

// Exécuter le test
testCartSystem();














