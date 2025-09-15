const mongoose = require('mongoose');
const Notification = require('../models/Notification');
const User = require('../models/User');
require('dotenv').config();

const createSimpleNotification = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    const seller = await User.findOne({ role: 'seller' });
    const buyer = await User.findOne({ role: 'user' });

    if (!seller || !buyer) {
      console.log('❌ Utilisateurs manquants');
      return;
    }

    // Créer une notification simple
    const notification = new Notification({
      recipient: seller._id,
      sender: buyer._id,
      type: 'order',
      title: 'Nouvelle commande reçue !',
      message: `${buyer.firstName} ${buyer.lastName} a passé une commande de 5,000 FCFA`,
      data: {
        amount: 5000,
      },
    });

    await notification.save();
    console.log('✅ Notification créée:', notification._id);
    console.log('📧 Pour:', seller.email);
    console.log('📧 De:', buyer.email);

    // Vérifier que la notification existe
    const check = await Notification.findById(notification._id);
    console.log('✅ Vérification:', check ? 'OK' : 'ERREUR');
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

createSimpleNotification();
