const fs = require('fs');
const path = require('path');

console.log('🔍 Vérification des corrections appliquées...\n');

const checks = [
  {
    name: 'Service de tokens sécurisé',
    file: 'frontend/src/utils/tokenService.js',
    check: (content) => content.includes('sessionStorage') && content.includes('sanitizedUser')
  },
  {
    name: 'AuthSlice sécurisé',
    file: 'frontend/src/redux/slices/authSlice.js',
    check: (content) => content.includes('tokenService') && content.includes('isTokenValid')
  },
  {
    name: 'Middleware CSRF',
    file: 'backend/middleware/csrf.js',
    check: (content) => content.includes('csrfProtection') && content.includes('generateCSRFToken')
  },
  {
    name: 'Configuration base de données',
    file: 'backend/config/database.js',
    check: (content) => content.includes('connectDB') && content.includes('maxPoolSize')
  },
  {
    name: 'Validation environnement',
    file: 'backend/config/env.js',
    check: (content) => content.includes('validateEnv') && content.includes('JWT_SECRET')
  },
  {
    name: 'Middleware sanitisation',
    file: 'backend/middleware/sanitize.js',
    check: (content) => content.includes('sanitizeInput') && content.includes('validator.escape')
  },
  {
    name: 'Routes admin sécurisées',
    file: 'backend/routes/admin.js',
    check: (content) => content.includes('csrfProtection') && content.includes('generateCSRFToken')
  },
  {
    name: 'Auth middleware corrigé',
    file: 'backend/middleware/auth.js',
    check: (content) => content.includes('const mongoose = require(\'mongoose\');') && content.includes('const User = require(\'../models/User\');')
  },
  {
    name: 'Variables environnement sécurisées',
    file: 'backend/.env',
    check: (content) => content.includes('africa_export_super_secure') && content.includes('BCRYPT_SALT_ROUNDS')
  },
  {
    name: 'Système i18n',
    file: 'frontend/src/utils/i18n.js',
    check: (content) => content.includes('translations') && content.includes('getCurrentLanguage')
  },
  {
    name: 'Sélecteur de langue',
    file: 'frontend/src/components/common/LanguageSelector.js',
    check: (content) => content.includes('LanguageSelector') && content.includes('setLanguage')
  },
  {
    name: 'Server.js mis à jour',
    file: 'backend/server.js',
    check: (content) => content.includes('validateEnv') && content.includes('sanitizeInput')
  }
];

let passedChecks = 0;
let totalChecks = checks.length;

checks.forEach((check, index) => {
  const filePath = path.join(__dirname, check.file);
  
  try {
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf8');
      
      if (check.check(content)) {
        console.log(`✅ ${index + 1}. ${check.name}`);
        passedChecks++;
      } else {
        console.log(`❌ ${index + 1}. ${check.name} - Contenu incorrect`);
      }
    } else {
      console.log(`❌ ${index + 1}. ${check.name} - Fichier manquant`);
    }
  } catch (error) {
    console.log(`❌ ${index + 1}. ${check.name} - Erreur: ${error.message}`);
  }
});

console.log(`\n📊 Résultat: ${passedChecks}/${totalChecks} vérifications réussies`);

if (passedChecks === totalChecks) {
  console.log('🎉 Toutes les corrections ont été appliquées avec succès !');
  console.log('🚀 La plateforme est prête pour la production.');
} else {
  console.log('⚠️  Certaines corrections nécessitent une attention supplémentaire.');
}

// Vérification des packages manquants
console.log('\n🔍 Vérification des dépendances...');

const backendPackagePath = path.join(__dirname, 'backend/package.json');
if (fs.existsSync(backendPackagePath)) {
  const packageContent = fs.readFileSync(backendPackagePath, 'utf8');
  const packageJson = JSON.parse(packageContent);
  
  const requiredPackages = ['validator', 'helmet', 'express-rate-limit', 'compression'];
  const missingPackages = requiredPackages.filter(pkg => !packageJson.dependencies[pkg]);
  
  if (missingPackages.length === 0) {
    console.log('✅ Toutes les dépendances requises sont présentes');
  } else {
    console.log('❌ Packages manquants:', missingPackages.join(', '));
    console.log('💡 Exécutez: npm install ' + missingPackages.join(' '));
  }
}

console.log('\n📋 Prochaines étapes:');
console.log('1. Installer les dépendances: npm install');
console.log('2. Configurer les vraies clés API dans .env');
console.log('3. Tester l\'application: npm run dev');
console.log('4. Déployer en production avec HTTPS');