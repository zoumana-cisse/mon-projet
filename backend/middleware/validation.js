const { validationResult } = require('express-validator');

/**
 * Middleware pour valider les requêtes avec express-validator
 */
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    // Formater les erreurs de manière plus claire
    const formattedErrors = errors.array().map(error => ({
      field: error.path || error.param,
      message: error.msg,
      value: error.value,
      location: error.location
    }));

    return res.status(400).json({
      success: false,
      message: 'Données invalides',
      errors: formattedErrors,
      errorCount: formattedErrors.length
    });
  }
  
  next();
};

/**
 * Middleware pour valider les IDs MongoDB
 */
const validateMongoId = (paramName) => {
  return (req, res, next) => {
    const id = req.params[paramName];
    
    if (!id || !require('mongoose').Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: `ID ${paramName} invalide`,
        field: paramName,
        value: id
      });
    }
    
    next();
  };
};

/**
 * Middleware pour valider les données de pagination
 */
const validatePagination = (req, res, next) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  
  if (page < 1) {
    return res.status(400).json({
      success: false,
      message: 'Le numéro de page doit être supérieur à 0',
      field: 'page',
      value: page
    });
  }
  
  if (limit < 1 || limit > 100) {
    return res.status(400).json({
      success: false,
      message: 'La limite doit être entre 1 et 100',
      field: 'limit',
      value: limit
    });
  }
  
  req.pagination = { page, limit };
  next();
};

module.exports = {
  validateRequest,
  validateMongoId,
  validatePagination
}; 