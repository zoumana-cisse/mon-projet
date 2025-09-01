const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Product = require('../models/Product');
require('dotenv').config({ path: 'C:/Users/ZOUMANA/Desktop/projet/backend/.env' });

// Connexion à MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const seedData = async () => {
  try {
    console.log('🌱 Début du seeding des données...');

    // Supprimer les données existantes
    await User.deleteMany({});
    await Product.deleteMany({});

    // Créer un utilisateur de test
    const hashedPassword = await bcrypt.hash('password123', 12);
    
    const testUser = new User({
      firstName: 'Test',
      lastName: 'User',
      email: 'test@example.com',
      password: hashedPassword,
      phone: '+221771234567',
      role: 'user',
      isVerified: true,
      company: 'Test Company'
    });

    await testUser.save();
    console.log('✅ Utilisateur de test créé:', testUser.email);

    // Créer un vendeur de test
    const testSeller = new User({
      firstName: 'Test',
      lastName: 'Seller',
      email: 'seller@example.com',
      password: hashedPassword,
      phone: '+221779876543',
      role: 'seller',
      isVerified: true,
      company: 'Test Seller Company'
    });

    await testSeller.save();
    console.log('✅ Vendeur de test créé:', testSeller.email);

    // Créer des produits de test
    const products = [
      {
        name: 'Haricot Rouge',
        description: 'Haricot rouge de qualité supérieure, cultivé localement',
        price: 2500,
        category: 'haricot',
        stock: 100,
        origin: 'Sénégal',
        unit: 'kg',
        minOrder: 5,
        rating: 4.5,
        reviewCount: 12,
        isFeatured: true,
        seller: testSeller._id,
        images: ['/images/product-placeholder.svg']
      },
      {
        name: 'Riz Basmati',
        description: 'Riz basmati parfumé, importé de qualité premium',
        price: 3500,
        category: 'riz',
        stock: 50,
        origin: 'Inde',
        unit: 'kg',
        minOrder: 2,
        rating: 4.8,
        reviewCount: 8,
        isFeatured: true,
        seller: testSeller._id,
        images: ['/images/product-placeholder.svg']
      },
      {
        name: 'Fonio Blanc',
        description: 'Fonio traditionnel, céréale ancestrale d\'Afrique de l\'Ouest',
        price: 1800,
        category: 'fonio',
        stock: 75,
        origin: 'Mali',
        unit: 'kg',
        minOrder: 3,
        rating: 4.2,
        reviewCount: 15,
        isFeatured: false,
        seller: testSeller._id,
        images: ['/images/product-placeholder.svg']
      },
      {
        name: 'Maïs Jaune',
        description: 'Maïs jaune frais, parfait pour la consommation et l\'alimentation animale',
        price: 1200,
        category: 'cereals',
        stock: 200,
        origin: 'Burkina Faso',
        unit: 'kg',
        minOrder: 10,
        rating: 4.0,
        reviewCount: 6,
        isFeatured: false,
        seller: testSeller._id,
        images: ['/images/product-placeholder.svg']
      },
      {
        name: 'Millet',
        description: 'Millet nutritif, céréale traditionnelle très appréciée',
        price: 1600,
        category: 'cereals',
        stock: 80,
        origin: 'Niger',
        unit: 'kg',
        minOrder: 5,
        rating: 4.3,
        reviewCount: 9,
        isFeatured: false,
        seller: testSeller._id,
        images: ['/images/product-placeholder.svg']
      }
    ];

    for (const productData of products) {
      const product = new Product(productData);
      await product.save();
      console.log('✅ Produit créé:', product.name);
    }

    // Créer l'index de texte pour la recherche
    try {
      await Product.collection.createIndex({ name: 'text', description: 'text' });
      console.log('✅ Index de texte créé pour les produits');
    } catch (error) {
      console.log('ℹ️ Index de texte déjà existant ou erreur:', error.message);
    }

    console.log('🎉 Seeding terminé avec succès !');
    console.log('\n📋 Comptes de test créés:');
    console.log('👤 Utilisateur: test@example.com / password123');
    console.log('🏪 Vendeur: seller@example.com / password123');
    console.log('\n📦 Produits créés:', products.length);

  } catch (error) {
    console.error('❌ Erreur lors du seeding:', error);
  } finally {
    mongoose.connection.close();
    console.log('🔌 Connexion MongoDB fermée');
  }
};

// Exécuter le script
seedData();
















