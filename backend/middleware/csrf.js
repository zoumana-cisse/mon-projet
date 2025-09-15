const crypto = require('crypto');

// Middleware de protection CSRF
const csrfProtection = (req, res, next) => {
  // Ignorer pour les requêtes GET
  if (req.method === 'GET') {
    return next();
  }

  // Vérifier la présence du token CSRF
  const csrfToken = req.headers['x-csrf-token'] || req.body._csrf;
  const sessionToken = req.session?.csrfToken;

  if (!csrfToken || !sessionToken || csrfToken !== sessionToken) {
    return res.status(403).json({
      success: false,
      message: 'Token CSRF invalide ou manquant',
    });
  }

  next();
};

// Générer un token CSRF
const generateCSRFToken = (req, res, next) => {
  if (!req.session) {
    return res.status(500).json({
      success: false,
      message: 'Session non configurée',
    });
  }

  // Générer un nouveau token si nécessaire
  if (!req.session.csrfToken) {
    req.session.csrfToken = crypto.randomBytes(32).toString('hex');
  }

  next();
};

// Route pour obtenir le token CSRF
const getCSRFToken = (req, res) => {
  res.json({
    success: true,
    csrfToken: req.session.csrfToken,
  });
};

module.exports = {
  csrfProtection,
  generateCSRFToken,
  getCSRFToken,
};
