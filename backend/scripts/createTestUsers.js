const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
require('dotenv').config({ path: './backend/.env' });

const createTestUsers = async () => {
  try {
    // Connexion à MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connexion à MongoDB établie');

    // Supprimer les utilisateurs existants (optionnel)
    await User.deleteMany({});
    console.log('🗑️ Utilisateurs existants supprimés');

    // Créer les utilisateurs de test
    const testUsers = [
      {
        email: 'admin@africa-export.com',
        password: process.env.TEST_ADMIN_PASSWORD || 'Admin123!',
        firstName: 'Admin',
        lastName: 'System',
        role: 'admin',
        isVerified: true
      },
      {
        email: 'vendeur@africa-export.com',
        password: process.env.TEST_SELLER_PASSWORD || 'Vendeur123!',
        firstName: 'Mamadou',
        lastName: 'Diallo',
        phone: '+224 62 012 03 78',
        role: 'seller',
        company: 'Diallo Export SARL',
        isVerified: true
      },
      {
        email: 'user@africa-export.com',
        password: process.env.TEST_USER_PASSWORD || 'User123!',
        firstName: 'Fatou',
        lastName: 'Camara',
        phone: '+224 77 123 45 67',
        role: 'user',
        isVerified: true
      },
      {
        email: 'vendeur2@africa-export.com',
        password: process.env.TEST_SELLER2_PASSWORD || 'Vendeur123!',
        firstName: 'Ibrahima',
        lastName: 'Sow',
        phone: '+221 77 987 65 43',
        role: 'seller',
        company: 'Sow Agro Export',
        isVerified: true
      }
    ];

    // Créer chaque utilisateur
    for (const userData of testUsers) {
      const user = new User(userData);
      await user.save();
      console.log(`✅ Utilisateur créé: ${user.email} (${user.role})`);
    }

    console.log('🎉 Tous les utilisateurs de test ont été créés avec succès!');
    console.log('\n📋 Comptes de test disponibles:');
    console.log('👤 Admin: admin@africa-export.com / Admin123!');
    console.log('🏪 Vendeur 1: vendeur@africa-export.com / Vendeur123!');
    console.log('🏪 Vendeur 2: vendeur2@africa-export.com / Vendeur123!');
    console.log('👤 Utilisateur: user@africa-export.com / User123!');

  } catch (error) {
    console.error('❌ Erreur lors de la création des utilisateurs:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Connexion MongoDB fermée');
    process.exit(0);
  }
};

// Exécuter le script
createTestUsers();
