const translations = {
  fr: {
    'home.categories.title': 'Explorez nos catégories',
    'home.featured.title': 'Produits vedettes',
    'home.advantages.title': 'Pourquoi choisir Africa Export Platform ?',
    'home.cta.title': 'Prêt à commencer ?'
  }
};

export const t = (key, defaultValue = '') => {
  return translations.fr[key] || defaultValue;
};

const i18n = {
  t
};

export default i18n;