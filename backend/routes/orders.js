const express = require('express');

const router = express.Router();
const { body, param, query } = require('express-validator');
const orderController = require('../controllers/orderController');
const { auth } = require('../middleware/auth');
const { validateRequest } = require('../middleware/validation');

// Validation schemas
const createOrderValidation = [
  body('items')
    .isArray({ min: 1 })
    .withMessage('Au moins un produit est requis'),
  body('items.*.product')
    .isMongoId()
    .withMessage('ID de produit invalide'),
  body('items.*.quantity')
    .isInt({ min: 1 })
    .withMessage('La quantité doit être au moins 1'),
  body('shippingAddress')
    .isObject()
    .withMessage('Adresse de livraison requise'),
  body('shippingAddress.street')
    .trim()
    .isLength({ min: 5 })
    .withMessage('Rue requise'),
  body('shippingAddress.city')
    .trim()
    .isLength({ min: 2 })
    .withMessage('Ville requise'),
  body('shippingAddress.country')
    .trim()
    .isLength({ min: 2 })
    .withMessage('Pays requis'),
  body('paymentMethod')
    .optional()
    .isIn(['cinetpay', 'paypal', 'bank_transfer'])
    .withMessage('Méthode de paiement invalide'),
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Les notes ne peuvent pas dépasser 500 caractères'),
  validateRequest,
];

const updateStatusValidation = [
  param('id')
    .isMongoId()
    .withMessage('ID de commande invalide'),
  body('status')
    .isIn(['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'])
    .withMessage('Statut invalide'),
  body('trackingNumber')
    .optional()
    .trim()
    .isLength({ min: 3 })
    .withMessage('Numéro de suivi invalide'),
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Les notes ne peuvent pas dépasser 500 caractères'),
  validateRequest,
];

const paymentValidation = [
  param('id')
    .isMongoId()
    .withMessage('ID de commande invalide'),
  body('paymentMethod')
    .isIn(['cinetpay', 'paypal', 'bank_transfer'])
    .withMessage('Méthode de paiement invalide'),
  body('paymentDetails')
    .isObject()
    .withMessage('Détails de paiement requis'),
  validateRequest,
];

const orderIdValidation = [
  param('id')
    .isMongoId()
    .withMessage('ID de commande invalide'),
  validateRequest,
];

// Routes utilisateur
router.get('/', auth, orderController.getUserOrders);
router.get('/:id', auth, orderIdValidation, orderController.getOrderById);
router.post('/', auth, createOrderValidation, orderController.createOrder);
router.put('/:id/status', auth, updateStatusValidation, orderController.updateOrderStatus);
router.post('/:id/payment', auth, paymentValidation, orderController.processPayment);

// Routes vendeur
router.get('/seller/orders', auth, orderController.getSellerOrders);

// Routes admin
router.get('/admin/all', auth, orderController.getAllOrders);

module.exports = router;
