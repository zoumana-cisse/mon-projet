const mongoose = require('mongoose');
const Product = require('../models/Product');
const User = require('../models/User');
require('dotenv').config();

const checkProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // Compter tous les produits
    const totalProducts = await Product.countDocuments();
    console.log(`📦 Total produits: ${totalProducts}`);

    // Trouver les vendeurs
    const sellers = await User.find({ role: 'seller' });
    console.log(`👥 Vendeurs trouvés: ${sellers.length}`);

    for (const seller of sellers) {
      const sellerProducts = await Product.find({ seller: seller._id });
      console.log(`📦 ${seller.email}: ${sellerProducts.length} produit(s)`);

      sellerProducts.forEach((product) => {
        console.log(`  - ${product.name} (${product.status})`);
      });
    }

    // Lister tous les produits
    const allProducts = await Product.find().populate('seller', 'email');
    console.log('\n📋 Tous les produits:');
    allProducts.forEach((product) => {
      console.log(`- ${product.name} par ${product.seller?.email || 'Vendeur inconnu'} (${product.status})`);
    });
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

checkProducts();
