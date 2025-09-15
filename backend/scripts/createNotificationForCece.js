const mongoose = require('mongoose');
const Notification = require('../models/Notification');
const User = require('../models/User');
require('dotenv').config();

const createNotificationForCece = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // Trouver cece et zoumana
    const cece = await User.findOne({ email: 'ceceduonamou1@gmail.com' });
    const zoumana = await User.findOne({ email: { $regex: 'zoumana', $options: 'i' } });

    // Si zoumana n'existe pas, utiliser l'acheteur par défaut
    const buyer = zoumana || await User.findOne({ role: 'user' });

    if (!cece || !buyer) {
      console.log('❌ Utilisateurs manquants:', { cece: !!cece, buyer: !!buyer });
      return;
    }

    console.log('👤 Vendeur (cece):', cece.email);
    console.log('👤 Acheteur:', buyer.email);

    // Créer une notification pour cece
    const notification = new Notification({
      recipient: cece._id,
      sender: buyer._id,
      type: 'order',
      title: 'Nouvelle commande reçue !',
      message: `${buyer.firstName} ${buyer.lastName} a passé une commande de 50,000 FCFA pour votre produit hibiscus`,
      data: {
        amount: 50000,
      },
    });

    await notification.save();
    console.log('✅ Notification créée pour cece:', notification._id);

    console.log('\n🎉 Notification créée ! Connectez-vous en tant que cece pour la voir.');
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

createNotificationForCece();
