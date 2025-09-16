const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Modèle User simplifié
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  phone: { type: String },
  role: { type: String, enum: ['user', 'seller', 'admin'], default: 'user' },
  isVerified: { type: Boolean, default: true }
});

const User = mongoose.model('User', userSchema);

async function createAdmin() {
  try {
    // Connexion à MongoDB
    await mongoose.connect('mongodb://localhost:27017/africa-export', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connecté à MongoDB');

    // Vérifier si l'admin existe déjà
    const existingAdmin = await User.findOne({ email: 'admin@test.com' });
    if (existingAdmin) {
      console.log('✅ Admin existe déjà:', existingAdmin.email);
      return;
    }

    // Créer l'admin
    const hashedPassword = await bcrypt.hash('password123', 12);
    
    const admin = new User({
      email: 'admin@test.com',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'Test',
      phone: '771234567',
      role: 'admin',
      isVerified: true
    });

    await admin.save();
    console.log('✅ Admin créé avec succès:', admin.email);

    // Créer aussi un vendeur et un acheteur
    const seller = await User.findOne({ email: 'vendeur@test.com' });
    if (!seller) {
      const sellerData = new User({
        email: 'vendeur@test.com',
        password: hashedPassword,
        firstName: 'Vendeur',
        lastName: 'Test',
        phone: '771234567',
        role: 'seller',
        isVerified: true
      });
      await sellerData.save();
      console.log('✅ Vendeur créé:', sellerData.email);
    }

    const buyer = await User.findOne({ email: 'acheteur@test.com' });
    if (!buyer) {
      const buyerData = new User({
        email: 'acheteur@test.com',
        password: hashedPassword,
        firstName: 'Acheteur',
        lastName: 'Test',
        phone: '771234567',
        role: 'user',
        isVerified: true
      });
      await buyerData.save();
      console.log('✅ Acheteur créé:', buyerData.email);
    }

    console.log('\n🎉 Comptes de test créés avec succès !');
    console.log('📋 Comptes disponibles :');
    console.log('• Admin: admin@test.com / password123');
    console.log('• Vendeur: vendeur@test.com / password123');
    console.log('• Acheteur: acheteur@test.com / password123');

  } catch (error) {
    console.error('❌ Erreur:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('✅ Déconnecté de MongoDB');
  }
}

createAdmin();

