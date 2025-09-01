const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const adminController = require('../controllers/adminController');

// Dashboard
router.get('/dashboard', auth, authorize('admin'), adminController.getDashboard);

module.exports = router;