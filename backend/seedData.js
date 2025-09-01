const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI);

const seedData = async () => {
  try {
    console.log('🌱 Ajout des données de test...');

    // Créer un utilisateur de test
    const hashedPassword = await bcrypt.hash('password123', 12);
    
    const testUser = new User({
      firstName: 'Test',
      lastName: 'User',
      email: 'test@example.com',
      password: hashedPassword,
      phone: '+221 77 123 45 67',
      role: 'user',
      isVerified: true
    });

    await testUser.save();
    console.log('✅ Utilisateur créé: test@example.com / password123');

    // Créer un vendeur
    const testSeller = new User({
      firstName: 'Test',
      lastName: 'Seller',
      email: 'seller@example.com',
      password: hashedPassword,
      phone: '+221 77 987 65 43',
      role: 'seller',
      isVerified: true
    });

    await testSeller.save();
    console.log('✅ Vendeur créé: seller@example.com / password123');

    // Créer des produits
    const products = [
      {
        name: 'Haricot Rouge',
        description: 'Haricot rouge de qualité',
        price: 2500,
        category: 'légumes secs',
        stock: 100,
        origin: 'Sénégal',
        seller: testSeller._id,
        images: ['/images/product-placeholder.svg']
      },
      {
        name: 'Riz Basmati',
        description: 'Riz basmati parfumé',
        price: 3500,
        category: 'céréales',
        stock: 50,
        origin: 'Inde',
        seller: testSeller._id,
        images: ['/images/product-placeholder.svg']
      },
      {
        name: 'Gombo Frais',
        description: 'Gombo frais local, idéal pour les sauces',
        price: 1500,
        category: 'légumes',
        stock: 80,
        origin: 'Burkina Faso',
        seller: testSeller._id,
        images: ['/images/product-placeholder.svg']
      },
      {
        name: 'Aubergine Africaine',
        description: 'Aubergine locale, parfaite pour les ragoûts',
        price: 1200,
        category: 'légumes',
        stock: 70,
        origin: 'Côte d'Ivoire',
        seller: testSeller._id,
        images: ['/images/product-placeholder.svg']
      },
      {
        name: 'Piment Habanero',
        description: 'Piment très fort pour relever vos plats',
        price: 500,
        category: 'épices',
        stock: 200,
        origin: 'Ghana',
        seller: testSeller._id,
        images: ['/images/product-placeholder.svg']
      },
      {
        name: 'Mangue Locale',
        description: 'Mangue juteuse et sucrée de saison',
        price: 800,
        category: 'fruits',
        stock: 150,
        origin: 'Mali',
        seller: testSeller._id,
        images: ['/images/product-placeholder.svg']
      },
      {
        name: 'Banane Plantain',
        description: 'Banane plantain verte ou mûre',
        price: 1000,
        category: 'fruits',
        stock: 120,
        origin: 'Cameroun',
        seller: testSeller._id,
        images: ['/images/product-placeholder.svg']
      },
      {
        name: 'Gingembre Frais',
        description: 'Racine de gingembre fraîche et aromatique',
        price: 700,
        category: 'épices',
        stock: 90,
        origin: 'Nigeria',
        seller: testSeller._id,
        images: ['/images/product-placeholder.svg']
      },
      {
        name: 'Ail Local',
        description: 'Ail frais cultivé localement',
        price: 600,
        category: 'épices',
        stock: 110,
        origin: 'Sénégal',
        seller: testSeller._id,
        images: ['/images/product-placeholder.svg']
      },
      {
        name: 'Mil',
        description: 'Mil de qualité supérieure pour couscous ou bouillie',
        price: 2000,
        category: 'céréales',
        stock: 100,
        origin: 'Niger',
        seller: testSeller._id,
        images: ['/images/product-placeholder.svg']
      },
      {
        name: 'Maïs Séché',
        description: 'Maïs séché, idéal pour la farine ou la cuisson',
        price: 1800,
        category: 'céréales',
        stock: 130,
        origin: 'Bénin',
        seller: testSeller._id,
        images: ['/images/product-placeholder.svg']
      }
    ];

    for (const productData of products) {
      const product = new Product(productData);
      await product.save();
    }

    console.log('✅ Produits créés:', products.length);
    console.log('🎉 Données de test ajoutées !');

  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    mongoose.connection.close();
  }
};

seedData();













