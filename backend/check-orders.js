const mongoose = require('mongoose');
const Order = require('./models/Order');
const User = require('./models/User');
const Product = require('./models/Product');
require('dotenv').config();

const checkOrders = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // Vérifier les commandes
    const orders = await Order.find().populate('user', 'firstName lastName email').populate('items.product', 'name');
    console.log(`📦 Nombre de commandes: ${orders.length}`);
    
    orders.forEach(order => {
      console.log(`- ${order.orderNumber}: ${order.user?.firstName} ${order.user?.lastName} - Status: ${order.status} - Items: ${order.items.length} - Total: ${order.totalAmount} FCFA`);
    });

    // Vérifier les vendeurs
    const sellers = await User.find({ role: 'seller' });
    console.log(`\n👤 Vendeurs: ${sellers.length}`);
    sellers.forEach(seller => {
      console.log(`- ${seller.firstName} ${seller.lastName} (${seller.email})`);
    });

    // Vérifier les commandes par vendeur
    for (const seller of sellers) {
      const sellerOrders = await Order.find({ seller: seller._id });
      console.log(`\n📊 Commandes pour ${seller.firstName}: ${sellerOrders.length}`);
    }

  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

checkOrders();
