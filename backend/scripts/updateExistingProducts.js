const mongoose = require('mongoose');
const Product = require('../models/Product');
require('dotenv').config({ path: '../.env' });

const updateProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie pour la mise à jour.');

    const result = await Product.updateMany(
      { status: { $exists: false } },
      { $set: { status: 'pending' } },
    );

    console.log('🔍 Recherche des produits sans statut...');
    console.log(`✨ ${result.nModified} produits ont été mis à jour avec le statut \'pending\'.`);
  } catch (error) {
    console.error('❌ Erreur lors de la mise à jour des produits:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Connexion MongoDB fermée.');
  }
};

updateProducts();
