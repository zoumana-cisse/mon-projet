const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const paymentController = require('../controllers/paymentController');

// Créer un paiement
router.post('/', auth, paymentController.createPayment);

// Obtenir le statut d'un paiement
router.get('/:paymentId', auth, paymentController.getPaymentStatus);

// Obtenir l'historique des paiements de l'utilisateur
router.get('/', auth, paymentController.getUserPayments);

// Confirmer un paiement
router.post('/:paymentId/confirm', auth, paymentController.confirmPayment);

module.exports = router;