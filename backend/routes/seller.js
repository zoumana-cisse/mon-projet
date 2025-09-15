const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const sellerController = require('../controllers/sellerController');

// Middleware pour vérifier que l'utilisateur est un vendeur
router.use(auth);
router.use(authorize('seller'));

// Dashboard
router.get('/dashboard', sellerController.getDashboardStats);

// Products management
router.get('/products', sellerController.getProducts);
router.get('/products/:id', sellerController.getProduct);
router.post('/products', sellerController.createProduct);
router.put('/products/:id', sellerController.updateProduct);
router.delete('/products/:id', sellerController.deleteProduct);

// Orders management
router.get('/orders', sellerController.getOrders);
router.get('/orders/:id', sellerController.getOrder);
router.put('/orders/:id/status', sellerController.updateOrderStatus);

// Analytics
router.get('/analytics', (req, res) => {
  res.json({ success: true, message: 'Analytics vendeur - à implémenter' });
});

// Profile management
router.get('/profile', (req, res) => {
  res.json({ success: true, data: req.user });
});

router.put('/profile', (req, res) => {
  res.json({ success: true, message: 'Profil mis à jour' });
});

// Notifications
router.get('/notifications', (req, res) => {
  res.json({ success: true, data: [] });
});

// Settings
router.get('/settings', (req, res) => {
  res.json({ success: true, data: {} });
});

router.put('/settings', (req, res) => {
  res.json({ success: true, message: 'Paramètres mis à jour' });
});

module.exports = router;





