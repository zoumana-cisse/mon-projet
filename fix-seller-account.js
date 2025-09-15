const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: './backend/.env' });

const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: String,
  password: String,
  role: String,
  company: String,
  phone: String,
  isVerified: { type: Boolean, default: true }
});

const User = mongoose.model('User', userSchema);

async function fixSellerAccount() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connecté à MongoDB');

    // Supprimer l'ancien compte s'il existe
    await User.deleteOne({ email: 'vendeur.test@gmail.com' });

    // Créer un nouveau compte vendeur
    const hashedPassword = await bcrypt.hash('123456', 12);
    
    const seller = new User({
      firstName: 'Vendeur',
      lastName: 'Test',
      email: 'vendeur.test@gmail.com',
      password: hashedPassword,
      role: 'seller',
      company: 'Ma Boutique',
      phone: '+221 77 123 45 67',
      isVerified: true
    });

    await seller.save();
    console.log('✅ Compte vendeur créé:');
    console.log('   Email: vendeur.test@gmail.com');
    console.log('   Mot de passe: 123456');
    console.log('   Rôle: seller');

    // Mettre à jour le compte Cécé pour être vendeur
    await User.updateOne(
      { email: 'ceceduonamou1@gmail.com' },
      { 
        role: 'seller',
        company: 'Entreprise Cécé'
      }
    );
    console.log('✅ Compte Cécé mis à jour en vendeur');

  } catch (error) {
    console.error('❌ Erreur:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

fixSellerAccount();