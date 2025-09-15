const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
// CSRF est désactivé car incompatible avec l'authentification JWT sans session
// const { csrfProtection, generateCSRFToken, getCSRFToken } = require('../middleware/csrf');
const adminController = require('../controllers/adminController');

// router.use(generateCSRFToken);
// router.get('/csrf-token', auth, authorize('admin'), getCSRFToken);

// Dashboard
router.get('/dashboard', auth, authorize('admin'), adminController.getDashboard);

// Users management
router.get('/users', auth, authorize('admin'), adminController.getUsers);
router.post('/users', auth, authorize('admin'), adminController.createUser);
router.get('/users/:id', auth, authorize('admin'), adminController.getUser);
router.put('/users/:id', auth, authorize('admin'), adminController.updateUser);
router.put('/users/:id/role', auth, authorize('admin'), adminController.updateUser);
router.put('/users/:id/suspend', auth, authorize('admin'), adminController.suspendUser);
router.put('/users/:id/reactivate', auth, authorize('admin'), adminController.reactivateUser);
router.delete('/users/:id', auth, authorize('admin'), adminController.deleteUser);

// Products management
router.get('/products', auth, authorize('admin'), adminController.getProducts);
router.put('/products/:id/approve', auth, authorize('admin'), adminController.approveProduct);

// Orders management
router.get('/orders', auth, authorize('admin'), adminController.getOrders);
router.get('/orders/:id', auth, authorize('admin'), adminController.getOrder);
router.put('/orders/:id/refuse', auth, authorize('admin'), adminController.refuseOrder);
// router.put('/orders/:id/status', auth, authorize('admin'), adminController.updateOrderStatus); // Fonction non définie dans adminController

// Disputes management
router.post('/disputes', auth, authorize('admin'), adminController.createDispute);
router.put('/disputes/:orderId/resolve', auth, authorize('admin'), adminController.resolveDispute);

// Billing and invoicing
router.get('/orders/:orderId/invoice', auth, authorize('admin'), adminController.generateInvoice);

// Settings management
router.get('/settings', auth, authorize('admin'), adminController.getSettings);
router.put('/settings', auth, authorize('admin'), adminController.updateSettings);

// Detailed statistics
// router.get('/stats/sales-over-time', auth, authorize('admin'), adminController.getSalesOverTime); // Fonction non définie dans adminController

module.exports = router;
