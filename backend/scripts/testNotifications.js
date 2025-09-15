const mongoose = require('mongoose');
const Notification = require('../models/Notification');
const User = require('../models/User');
require('dotenv').config();

const testNotifications = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // Trouver un vendeur et un acheteur
    const seller = await User.findOne({ role: 'seller' });
    const buyer = await User.findOne({ role: 'user' });

    if (!seller || !buyer) {
      console.log('❌ Vendeur ou acheteur non trouvé');
      return;
    }

    console.log('Vendeur trouvé:', seller.email);
    console.log('Acheteur trouvé:', buyer.email);

    // Créer une notification de test
    const notification = new Notification({
      recipient: seller._id,
      sender: buyer._id,
      type: 'order',
      title: 'Test - Nouvelle commande',
      message: `${buyer.firstName} ${buyer.lastName} a passé une commande de test`,
      data: {
        amount: 5000,
      },
    });

    await notification.save();
    console.log('✅ Notification de test créée:', notification._id);

    // Vérifier les notifications du vendeur
    const notifications = await Notification.find({ recipient: seller._id })
      .populate('sender', 'firstName lastName')
      .sort({ createdAt: -1 });

    console.log(`📋 ${notifications.length} notification(s) trouvée(s) pour le vendeur:`);
    notifications.forEach((notif) => {
      console.log(`- ${notif.title}: ${notif.message} (${notif.read ? 'Lu' : 'Non lu'})`);
    });
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

testNotifications();
