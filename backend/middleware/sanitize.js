const validator = require('validator');

// Middleware de sanitisation des données d'entrée
const sanitizeInput = (req, res, next) => {
  // Fonction récursive pour nettoyer les objets
  const sanitizeObject = (obj) => {
    if (typeof obj !== 'object' || obj === null) {
      return obj;
    }

    if (Array.isArray(obj)) {
      return obj.map(sanitizeObject);
    }

    const sanitized = {};
    for (const [key, value] of Object.entries(obj)) {
      if (typeof value === 'string') {
        // Échapper les caractères HTML dangereux
        sanitized[key] = validator.escape(value.trim());
      } else if (typeof value === 'object') {
        sanitized[key] = sanitizeObject(value);
      } else {
        sanitized[key] = value;
      }
    }
    return sanitized;
  };

  // Sanitiser le body de la requête
  if (req.body) {
    req.body = sanitizeObject(req.body);
  }

  // Sanitiser les paramètres de requête
  if (req.query) {
    req.query = sanitizeObject(req.query);
  }

  next();
};

// Validation spécifique pour l'email
const validateEmail = (email) => validator.isEmail(email) && validator.isLength(email, { max: 254 });

// Validation spécifique pour le mot de passe
const validatePassword = (password) => validator.isLength(password, { min: 6, max: 128 })
         && validator.matches(password, /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/);

// Validation spécifique pour les noms
const validateName = (name) => validator.isLength(name, { min: 1, max: 50 })
         && validator.matches(name, /^[a-zA-ZÀ-ÿ\s'-]+$/);

// Validation spécifique pour les prix
const validatePrice = (price) => validator.isFloat(price.toString(), { min: 0, max: 999999 });

// Middleware de validation pour l'inscription
const validateRegistration = (req, res, next) => {
  const {
    email, password, firstName, lastName,
  } = req.body;
  const errors = [];

  if (!email || !validateEmail(email)) {
    errors.push('Email invalide');
  }

  if (!password || !validatePassword(password)) {
    errors.push('Le mot de passe doit contenir au moins 6 caractères avec une majuscule, une minuscule et un chiffre');
  }

  if (!firstName || !validateName(firstName)) {
    errors.push('Prénom invalide');
  }

  if (!lastName || !validateName(lastName)) {
    errors.push('Nom invalide');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Données invalides',
      errors,
    });
  }

  next();
};

// Middleware de validation pour la connexion
const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  const errors = [];

  if (!email || !validateEmail(email)) {
    errors.push('Email invalide');
  }

  if (!password || !validator.isLength(password, { min: 1 })) {
    errors.push('Mot de passe requis');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Données invalides',
      errors,
    });
  }

  next();
};

// Middleware de validation pour les produits
const validateProduct = (req, res, next) => {
  const {
    name, price, description, category,
  } = req.body;
  const errors = [];

  if (!name || !validator.isLength(name, { min: 1, max: 100 })) {
    errors.push('Nom du produit invalide (1-100 caractères)');
  }

  if (!price || !validatePrice(price)) {
    errors.push('Prix invalide');
  }

  if (description && !validator.isLength(description, { max: 1000 })) {
    errors.push('Description trop longue (max 1000 caractères)');
  }

  if (category && !validator.isLength(category, { max: 50 })) {
    errors.push('Catégorie invalide');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Données invalides',
      errors,
    });
  }

  next();
};

module.exports = {
  sanitizeInput,
  validateRegistration,
  validateLogin,
  validateProduct,
  validateEmail,
  validatePassword,
  validateName,
  validatePrice,
};
