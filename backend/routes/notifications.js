const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const notificationController = require('../controllers/notificationController');

// Obtenir les notifications de l'utilisateur
router.get('/', auth, notificationController.getUserNotifications);

// Marquer une notification comme lue
router.put('/:notificationId/read', auth, notificationController.markAsRead);

// Marquer toutes les notifications comme lues
router.put('/read-all', auth, notificationController.markAllAsRead);

// Supprimer une notification
router.delete('/:notificationId', auth, notificationController.deleteNotification);

// Obtenir les statistiques des notifications
router.get('/stats', auth, notificationController.getNotificationStats);

// Créer une notification (admin seulement)
const authorize = require('../middleware/authorize');
router.post('/', auth, authorize('admin'), notificationController.createNotification);

module.exports = router;