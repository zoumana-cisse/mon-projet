const mongoose = require('mongoose');
const User = require('../models/User');
const Product = require('../models/Product');
require('dotenv').config();

const testSellerProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // Trouver cece
    const cece = await User.findOne({ email: 'ceceduonamou1@gmail.com' });
    if (!cece) {
      console.log('❌ Utilisateur cece non trouvé');
      return;
    }

    console.log('👤 Utilisateur cece trouvé:', cece._id);

    // Chercher ses produits
    const products = await Product.find({ seller: cece._id })
      .populate('seller', 'firstName lastName company');

    console.log(`📦 Produits de cece: ${products.length}`);
    products.forEach((product) => {
      console.log(`  - ${product.name} (${product.status}) - Vendeur: ${product.seller?.firstName || 'N/A'}`);
    });

    // Vérifier si les produits ont bien le bon seller
    const allProducts = await Product.find().populate('seller', 'email firstName');
    console.log('\n📋 Vérification de tous les produits:');
    allProducts.forEach((product) => {
      console.log(`- ${product.name} -> Vendeur: ${product.seller?.email || 'NULL'} (ID: ${product.seller?._id || 'NULL'})`);
    });
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

testSellerProducts();
