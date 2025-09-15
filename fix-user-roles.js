const mongoose = require('mongoose');
require('dotenv').config({ path: './backend/.env' });

// Modèle User simplifié
const userSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  email: String,
  role: {
    type: String,
    enum: ['user', 'seller', 'admin'],
    default: 'user'
  },
  company: String
});

const User = mongoose.model('User', userSchema);

async function fixUserRoles() {
  try {
    console.log('🔧 Correction des rôles utilisateurs...\n');

    // Connexion à MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connecté à MongoDB');

    // Récupérer tous les utilisateurs
    const users = await User.find({});
    console.log(`📊 ${users.length} utilisateurs trouvés\n`);

    for (const user of users) {
      console.log(`👤 ${user.firstName} ${user.lastName} (${user.email})`);
      console.log(`   Rôle actuel: ${user.role}`);
      
      // Si l'utilisateur a une entreprise mais n'est pas vendeur, le mettre en vendeur
      if (user.company && user.role === 'user') {
        user.role = 'seller';
        await user.save();
        console.log(`   ✅ Mis à jour vers: seller`);
      } else {
        console.log(`   ℹ️  Pas de changement nécessaire`);
      }
      console.log('');
    }

    // Créer un utilisateur vendeur de test si aucun n'existe
    const sellerCount = await User.countDocuments({ role: 'seller' });
    if (sellerCount === 0) {
      console.log('🏪 Aucun vendeur trouvé, création d\'un compte vendeur de test...');
      
      const testSeller = new User({
        firstName: 'Test',
        lastName: 'Vendeur',
        email: 'vendeur@test.com',
        role: 'seller',
        company: 'Entreprise Test'
      });
      
      await testSeller.save();
      console.log('✅ Compte vendeur de test créé');
    }

    console.log('\n🎉 Correction terminée!');
    
  } catch (error) {
    console.error('❌ Erreur:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

fixUserRoles();