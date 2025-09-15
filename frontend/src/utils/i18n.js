// Configuration d'internationalisation
const translations = {
  "fr": {
    "Accueil": "Accueil",
    "Produits": "Produits",
    "À propos": "À propos",
    "Contact": "Contact",
    "Connexion": "Connexion",
    "Inscription": "Inscription",
    "Déconnexion": "Déconnexion",
    "Mon compte": "Mon compte",
    "Administration": "Administration",
    "Voir plus": "Voir plus",
    "Ajouter au panier": "Ajouter au panier",
    "Acheter maintenant": "Acheter maintenant",
    "Envoyer": "Envoyer",
    "Valider": "Valider",
    "Annuler": "Annuler",
    "Retour": "Retour",
    "Suivant": "Suivant",
    "Précédent": "Précédent",
    "Bienvenue": "Bienvenue",
    "Merci": "Merci",
    "Erreur": "Erreur",
    "Succès": "Succès",
    "Chargement...": "Chargement...",
    "Aucun résultat": "Aucun résultat",
    "Email": "Email",
    "Mot de passe": "Mot de passe",
    "Nom": "Nom",
    "Prénom": "Prénom",
    "Téléphone": "Téléphone",
    "Adresse": "Adresse",
    "Message": "Message",
    "Sujet": "Sujet",
    "Page d'accueil": "Page d'accueil",
    "Catalogue": "Catalogue",
    "Détails du produit": "Détails du produit",
    "Panier": "Panier",
    "Commandes": "Commandes",
    "Profil": "Profil",
    "En attente": "En attente",
    "Confirmé": "Confirmé",
    "Expédié": "Expédié",
    "Livré": "Livré",
    "Annulé": "Annulé"
  },
  "en": {
    "Accueil": "Home",
    "Produits": "Products",
    "À propos": "About",
    "Contact": "Contact",
    "Connexion": "Login",
    "Inscription": "Register",
    "Déconnexion": "Logout",
    "Mon compte": "My Account",
    "Administration": "Administration",
    "Voir plus": "See more",
    "Ajouter au panier": "Add to cart",
    "Acheter maintenant": "Buy now",
    "Envoyer": "Send",
    "Valider": "Validate",
    "Annuler": "Cancel",
    "Retour": "Back",
    "Suivant": "Next",
    "Précédent": "Previous",
    "Bienvenue": "Welcome",
    "Merci": "Thank you",
    "Erreur": "Error",
    "Succès": "Success",
    "Chargement...": "Loading...",
    "Aucun résultat": "No results",
    "Email": "Email",
    "Mot de passe": "Password",
    "Nom": "Last name",
    "Prénom": "First name",
    "Téléphone": "Phone",
    "Adresse": "Address",
    "Message": "Message",
    "Sujet": "Subject",
    "Page d'accueil": "Home page",
    "Catalogue": "Catalog",
    "Détails du produit": "Product details",
    "Panier": "Cart",
    "Commandes": "Orders",
    "Profil": "Profile",
    "En attente": "Pending",
    "Confirmé": "Confirmed",
    "Expédié": "Shipped",
    "Livré": "Delivered",
    "Annulé": "Cancelled"
  }
};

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
