const fs = require('fs');
const path = require('path');

// Configuration i18n améliorée
const i18nConfig = {
  fr: {
    // Navigation
    'Accueil': 'Accueil',
    'Produits': 'Produits',
    'À propos': 'À propos',
    'Contact': 'Contact',
    'Connexion': 'Connexion',
    'Inscription': 'Inscription',
    'Déconnexion': 'Déconnexion',
    'Mon compte': 'Mon compte',
    'Administration': 'Administration',
    
    // Boutons
    'Voir plus': 'Voir plus',
    'Ajouter au panier': 'Ajouter au panier',
    'Acheter maintenant': 'Acheter maintenant',
    'Envoyer': 'Envoyer',
    'Valider': 'Valider',
    'Annuler': 'Annuler',
    'Retour': 'Retour',
    'Suivant': 'Suivant',
    'Précédent': 'Précédent',
    
    // Messages
    'Bienvenue': 'Bienvenue',
    'Merci': 'Merci',
    'Erreur': 'Erreur',
    'Succès': 'Succès',
    'Chargement...': 'Chargement...',
    'Aucun résultat': 'Aucun résultat',
    
    // Formulaires
    'Email': 'Email',
    'Mot de passe': 'Mot de passe',
    'Nom': 'Nom',
    'Prénom': 'Prénom',
    'Téléphone': 'Téléphone',
    'Adresse': 'Adresse',
    'Message': 'Message',
    'Sujet': 'Sujet',
    
    // Pages
    'Page d\'accueil': 'Page d\'accueil',
    'Catalogue': 'Catalogue',
    'Détails du produit': 'Détails du produit',
    'Panier': 'Panier',
    'Commandes': 'Commandes',
    'Profil': 'Profil',
    
    // Statuts
    'En attente': 'En attente',
    'Confirmé': 'Confirmé',
    'Expédié': 'Expédié',
    'Livré': 'Livré',
    'Annulé': 'Annulé'
  },
  
  en: {
    // Navigation
    'Accueil': 'Home',
    'Produits': 'Products',
    'À propos': 'About',
    'Contact': 'Contact',
    'Connexion': 'Login',
    'Inscription': 'Register',
    'Déconnexion': 'Logout',
    'Mon compte': 'My Account',
    'Administration': 'Administration',
    
    // Boutons
    'Voir plus': 'See more',
    'Ajouter au panier': 'Add to cart',
    'Acheter maintenant': 'Buy now',
    'Envoyer': 'Send',
    'Valider': 'Validate',
    'Annuler': 'Cancel',
    'Retour': 'Back',
    'Suivant': 'Next',
    'Précédent': 'Previous',
    
    // Messages
    'Bienvenue': 'Welcome',
    'Merci': 'Thank you',
    'Erreur': 'Error',
    'Succès': 'Success',
    'Chargement...': 'Loading...',
    'Aucun résultat': 'No results',
    
    // Formulaires
    'Email': 'Email',
    'Mot de passe': 'Password',
    'Nom': 'Last name',
    'Prénom': 'First name',
    'Téléphone': 'Phone',
    'Adresse': 'Address',
    'Message': 'Message',
    'Sujet': 'Subject',
    
    // Pages
    'Page d\'accueil': 'Home page',
    'Catalogue': 'Catalog',
    'Détails du produit': 'Product details',
    'Panier': 'Cart',
    'Commandes': 'Orders',
    'Profil': 'Profile',
    
    // Statuts
    'En attente': 'Pending',
    'Confirmé': 'Confirmed',
    'Expédié': 'Shipped',
    'Livré': 'Delivered',
    'Annulé': 'Cancelled'
  }
};

// Sauvegarder la configuration i18n
const saveI18nConfig = () => {
  const configPath = path.join(__dirname, 'frontend', 'src', 'utils', 'i18n.js');
  
  const configContent = `// Configuration d'internationalisation
const translations = ${JSON.stringify(i18nConfig, null, 2)};

let currentLanguage = 'fr';

export const setLanguage = (lang) => {
  if (translations[lang]) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
  }
};

export const getCurrentLanguage = () => {
  return localStorage.getItem('language') || currentLanguage;
};

export const t = (key) => {
  const lang = getCurrentLanguage();
  return translations[lang]?.[key] || key;
};

export const initI18n = () => {
  const savedLang = localStorage.getItem('language');
  if (savedLang && translations[savedLang]) {
    currentLanguage = savedLang;
  }
};

export default { t, setLanguage, getCurrentLanguage, initI18n };
`;

  try {
    fs.writeFileSync(configPath, configContent, 'utf8');
    console.log('✅ Configuration i18n mise à jour');
  } catch (error) {
    console.error('❌ Erreur lors de la sauvegarde i18n:', error.message);
  }
};

// Créer un composant de sélecteur de langue
const createLanguageSelector = () => {
  const selectorPath = path.join(__dirname, 'frontend', 'src', 'components', 'common', 'LanguageSelector.js');
  
  const selectorContent = `import React from 'react';
import { setLanguage, getCurrentLanguage, t } from '../../utils/i18n';

const LanguageSelector = () => {
  const currentLang = getCurrentLanguage();

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    window.location.reload(); // Recharger pour appliquer les changements
  };

  return (
    <div className="language-selector">
      <select 
        value={currentLang} 
        onChange={(e) => handleLanguageChange(e.target.value)}
        className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-africa-gold"
      >
        <option value="fr">🇫🇷 Français</option>
        <option value="en">🇬🇧 English</option>
      </select>
    </div>
  );
};

export default LanguageSelector;
`;

  try {
    // Créer le dossier s'il n'existe pas
    const dir = path.dirname(selectorPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    fs.writeFileSync(selectorPath, selectorContent, 'utf8');
    console.log('✅ Composant LanguageSelector créé');
  } catch (error) {
    console.error('❌ Erreur lors de la création du sélecteur:', error.message);
  }
};

// Exécuter les corrections
console.log('🔧 Correction des problèmes d\'internationalisation...');
saveI18nConfig();
createLanguageSelector();
console.log('✅ Corrections i18n terminées');

console.log(`
📝 Instructions pour utiliser l'internationalisation :

1. Importer la fonction t dans vos composants :
   import { t } from '../utils/i18n';

2. Remplacer les textes par :
   <h1>{t('Bienvenue')}</h1>

3. Ajouter le sélecteur de langue dans Header.js :
   import LanguageSelector from '../common/LanguageSelector';
   <LanguageSelector />

4. Initialiser i18n dans App.js :
   import { initI18n } from './utils/i18n';
   useEffect(() => { initI18n(); }, []);
`);