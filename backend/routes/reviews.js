const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const reviewController = require('../controllers/reviewController');

// Créer un avis
router.post('/', auth, reviewController.createReview);

// Obtenir les avis d'un produit
router.get('/product/:productId', reviewController.getProductReviews);

// Marquer un avis comme utile
router.post('/:reviewId/helpful', auth, reviewController.markReviewHelpful);

// Répondre à un avis (vendeur)
router.post('/:reviewId/reply', auth, reviewController.replyToReview);

// Signaler un avis
router.post('/:reviewId/flag', auth, reviewController.flagReview);

// Obtenir les avis d'un utilisateur
router.get('/user', auth, reviewController.getUserReviews);

module.exports = router;






