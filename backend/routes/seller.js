const express = require('express');
const sellerController = require('../controllers/sellerController');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Middleware d'authentification pour toutes les routes
router.use(auth);

// Dashboard et statistiques
router.get('/dashboard', sellerController.getDashboard);
router.get('/stats', sellerController.getStats);

// Produits
router.get('/products', sellerController.getProducts);
router.get('/products/:id', sellerController.getProductById);
router.post('/products', sellerController.createProduct);
router.put('/products/:id', sellerController.updateProduct);
router.delete('/products/:id', sellerController.deleteProduct);

// Commandes
router.get('/orders', sellerController.getOrders);
router.get('/orders/:id', sellerController.getOrderById);
router.put('/orders/:id/status', sellerController.updateOrderStatus);

// Analytics
router.get('/analytics', sellerController.getAnalytics);
router.get('/reports/sales', sellerController.getSalesReport);
router.get('/products/:id/stats', sellerController.getProductStats);

// Clients
router.get('/customers', sellerController.getCustomers);

// Notifications
router.get('/notifications', sellerController.getNotifications);
router.put('/notifications/:id/read', sellerController.markNotificationAsRead);

// Paramètres
router.get('/settings', sellerController.getSettings);
router.put('/settings', sellerController.updateSettings);

// Paiements
router.get('/payouts', sellerController.getPayouts);
router.post('/payouts', sellerController.requestPayout);

module.exports = router;