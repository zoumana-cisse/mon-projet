
const mongoose = require('mongoose');
const User = require('./backend/models/User');
require('dotenv').config({ path: './backend/.env' }); // Load .env from backend directory

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/africa-export-platform';

async function checkUserExistence() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connecté à MongoDB:', MONGODB_URI);

    const adminUser = await User.findOne({ email: 'admin@africa-export.com' });
    if (adminUser) {
      console.log('Le compte admin (admin@africa-export.com) existe.');
    } else {
      console.log('Le compte admin (admin@africa-export.com) n\'existe PAS.');
    }

    const sellerUser = await User.findOne({ email: 'vendeur@africa-export.com' });
    if (sellerUser) {
      console.log('Le compte vendeur (vendeur@africa-export.com) existe.');
    } else {
      console.log('Le compte vendeur (vendeur@africa-export.com) n\'existe PAS.');
    }

    const buyerUser = await User.findOne({ email: 'acheteur@africa-export.com' });
    if (buyerUser) {
      console.log('Le compte acheteur (acheteur@africa-export.com) existe.');
    } else {
      console.log('Le compte acheteur (acheteur@africa-export.com) n\'existe PAS.');
    }

  } catch (error) {
    console.error('Erreur lors de la vérification des utilisateurs:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Déconnecté de MongoDB.');
  }
}

checkUserExistence();
