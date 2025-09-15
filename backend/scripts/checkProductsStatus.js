const mongoose = require('mongoose');
const Product = require('../models/Product');
require('dotenv').config({ path: '../.env' });

const checkProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie pour vérification.');

    const products = await Product.find({});

    if (products.length === 0) {
      console.log('❌ Aucun produit trouvé dans la base de données.');
    } else {
      console.log(`🔍 ${products.length} produits trouvés. Vérification du statut de chaque produit...`);
      products.forEach((product) => {
        console.log(`- Produit: "${product.name}", Statut: ${product.status ? `'${product.status}'` : 'NON DÉFINI'}`);
      });
    }
  } catch (error) {
    console.error('❌ Erreur lors de la vérification des produits:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Connexion MongoDB fermée.');
  }
};

checkProducts();
