const express = require('express');
const router = express.Router();
const { body, param } = require('express-validator');
const paymentController = require('../controllers/paymentController');
const { auth } = require('../middleware/auth');
const { validateRequest } = require('../middleware/validation');

// Validation schemas
const initiatePaymentValidation = [
  body('orderId')
    .isMongoId()
    .withMessage('ID de commande invalide'),
  body('paymentMethod')
    .isIn(['cinetpay', 'paypal', 'bank_transfer', 'stripe', 'orange_money', 'mtn_mobile_money', 'wave'])
    .withMessage('Méthode de paiement invalide'),
  validateRequest
];

const transactionIdValidation = [
  param('transactionId')
    .notEmpty()
    
    .withMessage('ID de transaction requis'),
  validateRequest
];

// Routes protégées
router.post('/initiate', auth, initiatePaymentValidation, paymentController.initiatePayment);
router.get('/verify/:transactionId', auth, transactionIdValidation, paymentController.verifyPayment);

// Stripe routes
router.post('/stripe/checkout', auth, paymentController.initiateCardPayment);
router.post('/stripe/webhook', express.raw({type: 'application/json'}), paymentController.stripeWebhook); // Stripe webhook needs raw body

// Routes publiques (callbacks)
router.post('/cinetpay/callback', paymentController.cinetPayCallback);

module.exports = router;
 