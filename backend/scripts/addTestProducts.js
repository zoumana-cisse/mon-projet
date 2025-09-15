const mongoose = require('mongoose');
const Product = require('../models/Product');
const User = require('../models/User');
require('dotenv').config();

const addTestProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // Trouver un vendeur
    const seller = await User.findOne({ role: 'seller' });
    if (!seller) {
      console.log('❌ Aucun vendeur trouvé');
      return;
    }

    const testProducts = [
      {
        name: 'Riz Basmati Premium',
        description: 'Riz basmati de qualité supérieure, cultivé au Sénégal.',
        price: 2500,
        category: 'cereals',
        images: ['https://via.placeholder.com/400x300/4ade80/ffffff?text=Riz+Basmati'],
        stock: 100,
        unit: 'kg',
        origin: 'Sénégal',
        seller: seller._id,
        featured: true,
        specifications: {
          quality: 'Premium',
          packaging: 'Sac de 25kg',
          certification: 'Bio',
        },
      },
      {
        name: 'Haricot Niébé',
        description: 'Haricot niébé traditionnel, riche en protéines.',
        price: 1800,
        category: 'legumes',
        images: ['https://via.placeholder.com/400x300/f59e0b/ffffff?text=Haricot+Niebe'],
        stock: 75,
        unit: 'kg',
        origin: 'Mali',
        seller: seller._id,
        featured: true,
      },
      {
        name: 'Fonio Blanc',
        description: 'Fonio blanc, céréale ancestrale d\'Afrique de l\'Ouest.',
        price: 3200,
        category: 'cereals',
        images: ['https://via.placeholder.com/400x300/8b5cf6/ffffff?text=Fonio+Blanc'],
        stock: 50,
        unit: 'kg',
        origin: 'Guinée',
        seller: seller._id,
        featured: true,
      },
    ];

    for (const productData of testProducts) {
      const product = new Product(productData);
      await product.save();
      console.log(`✅ Produit créé: ${product.name}`);
    }

    console.log('🎉 Produits de test créés avec succès!');
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

addTestProducts();
