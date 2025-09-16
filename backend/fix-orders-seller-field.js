const mongoose = require('mongoose');
const Order = require('./models/Order');
const User = require('./models/User');
require('dotenv').config();

const fixOrdersSellerField = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // Trouver le vendeur Cece
    const seller = await User.findOne({ email: 'ceceduonamou1@gmail.com' });
    if (!seller) {
      console.log('❌ Vendeur Cece non trouvé');
      return;
    }

    console.log('👤 Vendeur trouvé:', seller.firstName, seller.lastName, seller._id);

    // Ajouter le champ seller au niveau racine des commandes
    const result = await Order.updateMany(
      {},
      { $set: { seller: seller._id } }
    );

    console.log(`✅ ${result.modifiedCount} commandes mises à jour avec le champ seller`);

    // Vérifier les statistiques
    const stats = {
      totalOrders: await Order.countDocuments({ seller: seller._id }),
      pendingOrders: await Order.countDocuments({ seller: seller._id, status: 'pending' }),
      deliveredOrders: await Order.countDocuments({ seller: seller._id, status: 'delivered' }),
      processingOrders: await Order.countDocuments({ seller: seller._id, status: 'processing' }),
      totalRevenue: await Order.aggregate([
        { $match: { seller: seller._id, status: 'delivered' } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } }
      ])
    };

    console.log('\n📊 Nouvelles statistiques du vendeur:');
    console.log(`- Commandes totales: ${stats.totalOrders}`);
    console.log(`- Commandes en attente: ${stats.pendingOrders}`);
    console.log(`- Commandes livrées: ${stats.deliveredOrders}`);
    console.log(`- Commandes en cours: ${stats.processingOrders}`);
    console.log(`- Chiffre d'affaires: ${stats.totalRevenue[0]?.total || 0} FCFA`);

    console.log('\n🎉 Commandes correctement associées au vendeur !');

  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

fixOrdersSellerField();





