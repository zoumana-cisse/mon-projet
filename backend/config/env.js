// Configuration et validation des variables d'environnement
const validateEnv = () => {
  const requiredVars = [
    'JWT_SECRET',
    'MONGODB_URI',
    'CINETPAY_API_KEY',
    'CINETPAY_SITE_ID',
    'FRONTEND_URL',
    'BACKEND_URL',
  ];

  const missingVars = requiredVars.filter((varName) => !process.env[varName]);

  if (missingVars.length > 0) {
    console.error('❌ Variables d\'environnement manquantes:');
    missingVars.forEach((varName) => {
      console.error(`   - ${varName}`);
    });
    process.exit(1);
  }

  // Validation du JWT_SECRET
  if (process.env.JWT_SECRET.length < 32) {
    console.error('❌ JWT_SECRET doit contenir au moins 32 caractères');
    process.exit(1);
  }

  // Validation de l'URI MongoDB
  if (!process.env.MONGODB_URI.startsWith('mongodb')) {
    console.error('❌ MONGODB_URI doit être une URI MongoDB valide');
    process.exit(1);
  }

  if (process.env.NODE_ENV === 'development') {
    console.log('✅ Variables d\'environnement validées');
  }
};

module.exports = { validateEnv };
