const Notification = require('../models/Notification');
const User = require('../models/User');

class NotificationService {
  // Créer une notification de commande
  static async createOrderNotification(orderId, buyerId, sellerId, amount) {
    try {
      const buyer = await User.findById(buyerId);
      if (!buyer) return null;

      const notification = new Notification({
        recipient: sellerId,
        sender: buyerId,
        type: 'order',
        title: 'Nouvelle commande reçue',
        message: `${buyer.firstName} ${buyer.lastName} a passé une commande de ${amount.toLocaleString('fr-FR')} FCFA`,
        data: {
          orderId,
          amount,
        },
      });

      await notification.save();
      return notification;
    } catch (error) {
      console.error('Erreur création notification commande:', error);
      return null;
    }
  }

  // Créer une notification de changement de statut
  static async createStatusNotification(orderId, sellerId, buyerId, status, orderNumber) {
    try {
      const seller = await User.findById(sellerId);
      if (!seller) return null;

      const statusMessages = {
        confirmed: 'Votre commande a été confirmée',
        processing: 'Votre commande est en préparation',
        shipped: 'Votre commande a été expédiée',
        delivered: 'Votre commande a été livrée',
        cancelled: 'Votre commande a été annulée',
      };

      const notification = new Notification({
        recipient: buyerId,
        sender: sellerId,
        type: 'order',
        title: 'Mise à jour de commande',
        message: `${statusMessages[status]} (${orderNumber})`,
        data: {
          orderId,
          status,
        },
      });

      await notification.save();
      return notification;
    } catch (error) {
      console.error('Erreur création notification statut:', error);
      return null;
    }
  }

  // Créer une notification de paiement
  static async createPaymentNotification(orderId, buyerId, sellerId, amount, status) {
    try {
      const buyer = await User.findById(buyerId);
      if (!buyer) return null;

      const message = status === 'paid'
        ? `Paiement reçu de ${buyer.firstName} ${buyer.lastName} : ${amount.toLocaleString('fr-FR')} FCFA`
        : `Paiement échoué pour la commande de ${buyer.firstName} ${buyer.lastName}`;

      const notification = new Notification({
        recipient: sellerId,
        sender: buyerId,
        type: 'payment',
        title: status === 'paid' ? 'Paiement reçu' : 'Paiement échoué',
        message,
        data: {
          orderId,
          amount,
          status,
        },
      });

      await notification.save();
      return notification;
    } catch (error) {
      console.error('Erreur création notification paiement:', error);
      return null;
    }
  }
}

module.exports = NotificationService;
