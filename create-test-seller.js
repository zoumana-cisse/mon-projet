const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

async function createTestSeller() {
  try {
    console.log('🏪 Création d\'un compte vendeur de test...\n');

    const sellerData = {
      firstName: 'Jean',
      lastName: 'Vendeur',
      email: 'jean.vendeur@test.com',
      password: 'password123',
      confirmPassword: 'password123',
      role: 'seller',
      phone: '771234567',
      country: 'SN',
      company: 'Entreprise Jean Vendeur',
      terms: true
    };

    // Créer le compte
    console.log('1. Création du compte vendeur...');
    try {
      const registerResponse = await axios.post(`${API_BASE_URL}/auth/register`, sellerData);
      console.log('✅ Compte créé avec succès');
    } catch (error) {
      if (error.response?.status === 400 && error.response?.data?.message?.includes('existe déjà')) {
        console.log('ℹ️  Compte existe déjà');
      } else {
        throw error;
      }
    }

    // Se connecter
    console.log('2. Connexion...');
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: sellerData.email,
      password: sellerData.password
    });

    const token = loginResponse.data.token;
    console.log('✅ Connexion réussie');

    // Vérifier le profil
    console.log('3. Vérification du profil...');
    const profileResponse = await axios.get(`${API_BASE_URL}/auth/profile`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    const user = profileResponse.data.user;
    console.log(`✅ Profil: ${user.firstName} ${user.lastName}`);
    console.log(`   Email: ${user.email}`);
    console.log(`   Rôle: ${user.role}`);
    console.log(`   Entreprise: ${user.company || 'Non spécifiée'}`);

    // Créer un produit de test
    console.log('4. Création d\'un produit de test...');
    const productData = {
      name: 'Riz Basmati Premium',
      description: 'Riz basmati de qualité supérieure, grain long et parfumé.',
      category: 'cereals',
      origin: 'Sénégal',
      price: 1200,
      stock: 50,
      unit: 'kg',
      minOrder: 5,
      isAvailable: true,
      images: ['/images/product-placeholder.svg']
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

    console.log('\n🎉 Compte vendeur de test créé et fonctionnel!');
    console.log(`📧 Email: ${sellerData.email}`);
    console.log(`🔑 Mot de passe: ${sellerData.password}`);

  } catch (error) {
    console.error('❌ Erreur:', error.response?.data || error.message);
    if (error.response?.data?.errors) {
      error.response.data.errors.forEach(err => {
        console.error(`  - ${err.msg}`);
      });
    }
  }
}

createTestSeller();