const mongoose = require('mongoose');
const Order = require('../models/Order');
const User = require('../models/User');
const Notification = require('../models/Notification');
require('dotenv').config();

const checkLastOrder = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // Trouver la dernière commande
    const lastOrder = await Order.findOne()
      .populate('user', 'firstName lastName email')
      .populate('items.seller', 'firstName lastName email')
      .sort({ createdAt: -1 });

    if (!lastOrder) {
      console.log('❌ Aucune commande trouvée');
      return;
    }

    console.log('📦 Dernière commande:');
    console.log('- Numéro:', lastOrder.orderNumber);
    console.log('- Acheteur:', lastOrder.user.email);
    console.log('- Vendeur:', lastOrder.items[0].seller.email);
    console.log('- Montant:', lastOrder.totalAmount, 'FCFA');
    console.log('- Date:', lastOrder.createdAt);

    // Vérifier s'il y a une notification pour cette commande
    const notification = await Notification.findOne({
      recipient: lastOrder.items[0].seller._id,
      'data.orderId': lastOrder._id,
    }).populate('sender', 'firstName lastName email');

    if (notification) {
      console.log('✅ Notification trouvée:');
      console.log('- Titre:', notification.title);
      console.log('- Message:', notification.message);
      console.log('- Créée le:', notification.createdAt);
    } else {
      console.log('❌ Aucune notification trouvée pour cette commande');

      // Créer la notification manquante
      console.log('🔧 Création de la notification manquante...');
      const newNotification = new Notification({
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

      await newNotification.save();
      console.log('✅ Notification créée:', newNotification._id);
    }
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

checkLastOrder();
