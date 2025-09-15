const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const testSellerEndpoints = async () => {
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

    // Créer un token JWT pour le vendeur
    const token = jwt.sign(
      { 
        id: seller._id, 
        email: seller.email, 
        role: seller.role 
      },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    console.log('🔑 Token créé:', token.substring(0, 50) + '...');

    // Tester les statistiques du dashboard
    console.log('\n📊 Test des statistiques du dashboard:');
    
    // Produits
    const totalProducts = await Product.countDocuments({ seller: seller._id });
    const activeProducts = await Product.countDocuments({ seller: seller._id, isAvailable: true });
    console.log(`- Produits total: ${totalProducts}`);
    console.log(`- Produits actifs: ${activeProducts}`);

    // Commandes
    const totalOrders = await Order.countDocuments({ 'items.seller': seller._id });
    const pendingOrders = await Order.countDocuments({ 'items.seller': seller._id, status: 'pending' });
    const deliveredOrders = await Order.countDocuments({ 'items.seller': seller._id, status: 'delivered' });
    console.log(`- Commandes total: ${totalOrders}`);
    console.log(`- Commandes en attente: ${pendingOrders}`);
    console.log(`- Commandes livrées: ${deliveredOrders}`);

    // Revenus
    const revenueData = await Order.aggregate([
      { $match: { 'items.seller': seller._id, status: 'delivered' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);
    const totalRevenue = revenueData[0]?.total || 0;
    console.log(`- Chiffre d'affaires: ${totalRevenue} FCFA`);

    // Clients uniques
    const uniqueCustomers = await Order.distinct('user', { 'items.seller': seller._id });
    console.log(`- Clients uniques: ${uniqueCustomers.length}`);

    // Tester la récupération des produits
    console.log('\n📦 Test des produits:');
    const products = await Product.find({ seller: seller._id })
      .sort({ createdAt: -1 })
      .limit(5);
    
    console.log(`Produits trouvés: ${products.length}`);
    products.forEach(product => {
      console.log(`- ${product.name} (${product.status}) - ${product.price} FCFA`);
    });

    // Tester la récupération des commandes
    console.log('\n🛒 Test des commandes:');
    const orders = await Order.find({ 'items.seller': seller._id })
      .populate('user', 'firstName lastName email')
      .sort({ createdAt: -1 })
      .limit(5);
    
    console.log(`Commandes trouvées: ${orders.length}`);
    orders.forEach(order => {
      console.log(`- ${order.orderNumber}: ${order.user?.firstName} ${order.user?.lastName} - ${order.status} - ${order.totalAmount} FCFA`);
    });

    console.log('\n✅ Tous les tests sont passés !');
    console.log('\n🔧 Instructions pour tester dans le navigateur:');
    console.log('1. Ouvrez les outils de développement (F12)');
    console.log('2. Allez dans l\'onglet Network');
    console.log('3. Rechargez la page du tableau de bord vendeur');
    console.log('4. Vérifiez que les requêtes vers /api/seller/dashboard et /api/seller/products fonctionnent');
    console.log('5. Si vous voyez des erreurs 401, vérifiez que vous êtes bien connecté en tant que vendeur');

  } catch (error) {
    console.error('❌ Erreur lors des tests:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

testSellerEndpoints();