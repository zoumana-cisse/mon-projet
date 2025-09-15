const express = require('express');

const router = express.Router();
const { body, param, query } = require('express-validator');
const productController = require('../controllers/productController');
const { auth } = require('../middleware/auth');
const { validateRequest } = require('../middleware/validation');

// Validation schemas
const createProductValidation = [
  body('name')
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Le nom doit contenir entre 3 et 100 caractères'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('La description doit contenir entre 10 et 2000 caractères'),
  body('price')
    .isFloat({ min: 0 })
    .withMessage('Le prix doit être un nombre positif'),
  body('category')
    .isIn(['cereals', 'legumes', 'fruits', 'spices', 'other'])
    .withMessage('Catégorie invalide'),
  body('origin')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('L\'origine doit contenir entre 2 et 100 caractères'),
  body('stock')
    .isInt({ min: 0 })
    .withMessage('Le stock doit être un nombre entier positif'),
  body('unit')
    .isIn(['kg', 'ton', 'piece', 'bag'])
    .withMessage('Unité invalide'),
  body('minOrder')
    .optional()
    .isInt({ min: 1 })
    .withMessage('La commande minimum doit être au moins 1'),
  body('images')
    .optional()
    .isArray({ min: 1 })
    .withMessage('Au moins une image est requise'),
  // La validation isURL est retirée pour accepter les data-urls de prévisualisation
  validateRequest,
];

const updateProductValidation = [
  param('id')
    .isMongoId()
    .withMessage('ID de produit invalide'),
  body('name')
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Le nom doit contenir entre 3 et 100 caractères'),
  body('description')
    .optional()
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('La description doit contenir entre 10 et 2000 caractères'),
  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Le prix doit être un nombre positif'),
  body('category')
    .optional()
    .isIn(['cereals', 'legumes', 'fruits', 'spices', 'other'])
    .withMessage('Catégorie invalide'),
  body('stock')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Le stock doit être un nombre entier positif'),
  validateRequest,
];

const reviewValidation = [
  param('id')
    .isMongoId()
    .withMessage('ID de produit invalide'),
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('La note doit être entre 1 et 5'),
  body('comment')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Le commentaire ne peut pas dépasser 500 caractères'),
  validateRequest,
];

const productIdValidation = [
  param('id')
    .isMongoId()
    .withMessage('ID de produit invalide'),
  validateRequest,
];

const sellerIdValidation = [
  param('sellerId')
    .isMongoId()
    .withMessage('ID de vendeur invalide'),
  validateRequest,
];

// Routes publiques
router.get('/', productController.getAllProducts);
router.get('/featured', productController.getFeaturedProducts);
router.get('/categories', productController.getCategories);
router.get('/seller/:sellerId', sellerIdValidation, productController.getProductsBySeller);

// Routes publiques
router.get('/:id', productIdValidation, productController.getProductById);

// Routes protégées
router.get('/seller', auth, productController.getSellerProducts);
router.post('/', auth, createProductValidation, productController.createProduct);
router.put('/:id', auth, updateProductValidation, productController.updateProduct);
router.delete('/:id', auth, productIdValidation, productController.deleteProduct);
router.post('/:id/reviews', auth, reviewValidation, productController.addReview);

module.exports = router;
