const mongoose = require('mongoose');
const Notification = require('../models/Notification');
const User = require('../models/User');
require('dotenv').config();

const createNotificationForCurrentUser = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // Trouver l'utilisateur ceceduonamou1@gmail.com
    const currentUser = await User.findOne({ email: 'ceceduonamou1@gmail.com' });
    const buyer = await User.findOne({ role: 'user' });

    if (!currentUser) {
      console.log('❌ Utilisateur ceceduonamou1@gmail.com non trouvé');
      return;
    }

    if (!buyer) {
      console.log('❌ Acheteur non trouvé');
      return;
    }

    console.log('Utilisateur trouvé:', currentUser.email, 'ID:', currentUser._id);
    console.log('Acheteur:', buyer.email);

    // Créer une notification pour cet utilisateur spécifique
    const notification = new Notification({
      recipient: currentUser._id, // L'utilisateur connecté
      sender: buyer._id,
      type: 'order',
      title: 'Nouvelle commande reçue !',
      message: `${buyer.firstName} ${buyer.lastName} a passé une commande de 7,500 FCFA`,
      data: {
        amount: 7500,
      },
    });

    await notification.save();
    console.log('✅ Notification créée pour:', currentUser.email);
    console.log('📧 ID notification:', notification._id);

    // Vérifier
    const check = await Notification.findOne({ recipient: currentUser._id });
    console.log('✅ Vérification:', check ? 'Notification trouvée' : 'ERREUR');
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

createNotificationForCurrentUser();
