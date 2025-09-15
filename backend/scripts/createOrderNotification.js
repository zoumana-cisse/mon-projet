const mongoose = require('mongoose');
const Notification = require('../models/Notification');
const User = require('../models/User');
const Order = require('../models/Order');
require('dotenv').config();

const createOrderNotification = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // Trouver la dernière commande
    const lastOrder = await Order.findOne()
      .populate('user', 'firstName lastName')
      .populate('items.seller', 'firstName lastName')
      .sort({ createdAt: -1 });

    if (!lastOrder) {
      console.log('❌ Aucune commande trouvée');
      return;
    }

    console.log('Dernière commande:', lastOrder.orderNumber);
    console.log('Acheteur:', lastOrder.user.firstName, lastOrder.user.lastName);
    console.log('Vendeur:', lastOrder.items[0].seller.firstName, lastOrder.items[0].seller.lastName);

    // Créer la notification pour le vendeur
    const notification = new Notification({
      recipient: lastOrder.items[0].seller._id,
      sender: lastOrder.user._id,
      type: 'order',
      title: 'Nouvelle commande reçue',
      message: `${lastOrder.user.firstName} ${lastOrder.user.lastName} a passé une commande de ${lastOrder.totalAmount.toLocaleString('fr-FR')} FCFA`,
      data: {
        orderId: lastOrder._id,
        amount: lastOrder.totalAmount,
      },
    });

    await notification.save();
    console.log('✅ Notification créée pour la commande:', notification._id);
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

createOrderNotification();
