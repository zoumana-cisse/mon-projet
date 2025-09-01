const fs = require('fs');
const path = require('path');

// Fonction pour remplacer les textes hardcodés par des appels à t()
const fixI18nInFile = (filePath) => {
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = false;

    // Ajouter l'import i18n si pas présent
    if (!content.includes("import { t } from") && content.includes("import React")) {
      content = content.replace(
        /import React[^;]*;/,
        `$&\nimport { t } from '../utils/i18n';`
      );
      modified = true;
    }

    // Remplacements courants
    const replacements = [
      // Boutons
      { from: '"Ajouter"', to: '{t("btn.add", "Ajouter")}' },
      { from: '"Modifier"', to: '{t("btn.edit", "Modifier")}' },
      { from: '"Supprimer"', to: '{t("btn.delete", "Supprimer")}' },
      { from: '"Enregistrer"', to: '{t("btn.save", "Enregistrer")}' },
      { from: '"Annuler"', to: '{t("btn.cancel", "Annuler")}' },
      
      // Messages
      { from: '"Chargement..."', to: '{t("msg.loading", "Chargement...")}' },
      { from: '"Une erreur est survenue"', to: '{t("msg.error", "Une erreur est survenue")}' },
      
      // Produits
      { from: '"Disponible"', to: '{t("product.available", "Disponible")}' },
      { from: '"Indisponible"', to: '{t("product.unavailable", "Indisponible")}' },
    ];

    replacements.forEach(({ from, to }) => {
      if (content.includes(from)) {
        content = content.replace(new RegExp(from, 'g'), to);
        modified = true;
      }
    });

    if (modified) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`✅ Corrigé: ${filePath}`);
    }
  } catch (error) {
    console.error(`❌ Erreur avec ${filePath}:`, error.message);
  }
};

// Parcourir tous les fichiers React
const walkDir = (dir) => {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory() && !file.includes('node_modules')) {
      walkDir(filePath);
    } else if (file.endsWith('.js') || file.endsWith('.jsx')) {
      fixI18nInFile(filePath);
    }
  });
};

console.log('🔧 Correction automatique des problèmes d\'internationalisation...');
walkDir('./frontend/src');
console.log('✅ Correction terminée !');