const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Vérifier que l'URI MongoDB est définie
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI n\'est pas définie dans les variables d\'environnement');
    }

    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      maxPoolSize: 10,
      family: 4,
    });

    if (process.env.NODE_ENV === 'development') {
      console.log(`✅ MongoDB connecté: ${conn.connection.host}`);
    }

    mongoose.connection.on('error', (err) => {
      console.error('❌ Erreur MongoDB:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('⚠️ MongoDB déconnecté');
    });

    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('🔌 Connexion MongoDB fermée');
      process.exit(0);
    });
  } catch (error) {
    console.error('❌ Erreur de connexion à MongoDB:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
