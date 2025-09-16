const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');
require('dotenv').config();

const checkProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // Trouver le vendeur Cece
    const seller = await User.findOne({ email: 'ceceduonamou1@gmail.com' });
    if (!seller) {
      console.log('❌ Vendeur Cece non trouvé');
      return;
    }

    console.log('👤 Vendeur trouvé:', seller.firstName, seller.lastName);
    console.log('🆔 Vendeur ID:', seller._id);

    // Récupérer tous les produits du vendeur
    const products = await Product.find({ seller: seller._id }).sort({ createdAt: -1 });
    console.log(`\n📦 Produits trouvés: ${products.length}`);

    products.forEach((product, index) => {
      console.log(`\n${index + 1}. ${product.name}`);
      console.log(`   - ID: ${product._id}`);
      console.log(`   - Statut: ${product.status}`);
      console.log(`   - Prix: ${product.price} FCFA`);
      console.log(`   - Stock: ${product.stock}`);
      console.log(`   - Disponible: ${product.isAvailable ? 'Oui' : 'Non'}`);
      console.log(`   - Créé le: ${product.createdAt}`);
      console.log(`   - Vendeur ID: ${product.seller}`);
    });

    // Vérifier s'il y a des produits récents
    const recentProducts = await Product.find({ 
      seller: seller._id,
      createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } // Dernières 24h
    });

    console.log(`\n🆕 Produits créés dans les dernières 24h: ${recentProducts.length}`);
    recentProducts.forEach(product => {
      console.log(`- ${product.name} (${product.status})`);
    });

  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

checkProducts();





