const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
require('dotenv').config();

const updateAdminPassword = async () => {
  try {
    // Connexion à MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // Trouver l'admin
    const admin = await User.findOne({ email: 'admin@africa-export.com' });
    if (!admin) {
      console.log('❌ Admin non trouvé, création en cours...');
      const salt = await bcrypt.genSalt(12);
      const hashedPassword = await bcrypt.hash('Admin123!', salt);

      const newAdmin = new User({
        email: 'admin@africa-export.com',
        password: hashedPassword,
        firstName: 'Admin',
        lastName: 'System',
        role: 'admin',
        isVerified: true,
      });
      await newAdmin.save();
      console.log('✅ Admin créé avec succès');
    } else {
      console.log('🔄 Mise à jour du mot de passe admin...');
      const salt = await bcrypt.genSalt(12);
      admin.password = await bcrypt.hash('Admin123!', salt);
      await admin.save();
      console.log('✅ Mot de passe admin mis à jour');
    }

    console.log('🎉 Opération terminée!');
    console.log('📋 Identifiants admin:');
    console.log('Email: admin@africa-export.com');
    console.log('Mot de passe: Admin123!');
  } catch (error) {
    console.error('❌ Erreur:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Connexion MongoDB fermée');
  }
};

// Exécuter le script
updateAdminPassword();
