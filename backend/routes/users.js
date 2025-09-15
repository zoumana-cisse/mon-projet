const express = require('express');

const router = express.Router();
const userController = require('../controllers/userController');
const { auth } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Routes utilisateur
router.get('/profile', auth, userController.getProfile);
router.put('/profile', auth, userController.updateProfile);
router.post('/profile/avatar', auth, upload.single('avatar'), userController.updateAvatar);
router.put('/profile/password', auth, userController.changePassword);
router.get('/dashboard', auth, userController.getDashboard);
router.post('/request-seller', auth, userController.requestSellerRole);
router.get('/stats/spending-by-category', auth, userController.getSpendingByCategory);

// Routes vendeur
router.get('/seller/dashboard', auth, userController.getSellerDashboard);

// Routes admin
router.get('/admin/all', auth, userController.getAllUsers);
router.put('/admin/:id', auth, userController.updateUser);

module.exports = router;
