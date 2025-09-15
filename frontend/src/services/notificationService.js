// Service centralisé pour gérer toutes les notifications

const NOTIFICATION_TYPES = {
  NEW_ORDER: 'new_order',
  ORDER_STATUS: 'order_status',
  NEW_MESSAGE: 'new_message',
  PRODUCT_ADDED: 'product_added',
  PRODUCT_MODIFIED: 'product_modified',
  PRODUCT_DELETED: 'product_deleted'
};

class NotificationService {
  // Créer une notification
  createNotification(type, data) {
    const notification = {
      id: Date.now().toString(),
      type,
      timestamp: new Date().toISOString(),
      read: false,
      ...data
    };

    const notifications = JSON.parse(localStorage.getItem('orderNotifications') || '[]');
    notifications.push(notification);
    localStorage.setItem('orderNotifications', JSON.stringify(notifications));

    return notification;
  }

  // Notification de nouvelle commande (pour vendeur)
  notifyNewOrder(order) {
    return this.createNotification(NOTIFICATION_TYPES.NEW_ORDER, {
      recipientEmail: order.sellerId,
      title: 'Nouvelle commande reçue',
      message: `Nouvelle commande de ${order.buyerName} pour ${order.productName}`,
      order,
      icon: '📦'
    });
  }

  // Notification de changement de statut (pour acheteur)
  notifyOrderStatus(order, newStatus) {
    const statusMessages = {
      confirmed: 'confirmée ✅',
      preparing: 'en préparation 📦',
      shipped: 'expédiée 🚚',
      delivered: 'livrée ✅',
      cancelled: 'annulée ❌'
    };

    return this.createNotification(NOTIFICATION_TYPES.ORDER_STATUS, {
      recipientEmail: order.buyerId,
      title: 'Statut de commande mis à jour',
      message: `Votre commande #${order.id} pour ${order.productName} a été ${statusMessages[newStatus] || newStatus}`,
      order: { ...order, status: newStatus },
      icon: '🔄'
    });
  }

  // Notification de nouveau message
  notifyNewMessage(chatId, message, receiverEmail) {
    return this.createNotification(NOTIFICATION_TYPES.NEW_MESSAGE, {
      recipientEmail: receiverEmail,
      title: 'Nouveau message',
      message: `Nouveau message de ${message.senderName}`,
      chatId,
      messagePreview: message.text.substring(0, 50) + (message.text.length > 50 ? '...' : ''),
      icon: '💬'
    });
  }

  // Notification de produit ajouté (pour acheteurs intéressés)
  notifyProductAdded(product, interestedBuyers = []) {
    interestedBuyers.forEach(buyerEmail => {
      this.createNotification(NOTIFICATION_TYPES.PRODUCT_ADDED, {
        recipientEmail: buyerEmail,
        title: 'Nouveau produit disponible',
        message: `Un nouveau lot de ${product.name} est disponible chez ${product.seller?.firstName || 'un vendeur'}`,
        product,
        icon: '🆕'
      });
    });
  }

  // Notification de produit modifié
  notifyProductModified(product, interestedBuyers = []) {
    interestedBuyers.forEach(buyerEmail => {
      this.createNotification(NOTIFICATION_TYPES.PRODUCT_MODIFIED, {
        recipientEmail: buyerEmail,
        title: 'Produit mis à jour',
        message: `Le produit ${product.name} a été modifié`,
        product,
        icon: '✏️'
      });
    });
  }

  // Notification de produit supprimé
  notifyProductDeleted(product, interestedBuyers = []) {
    interestedBuyers.forEach(buyerEmail => {
      this.createNotification(NOTIFICATION_TYPES.PRODUCT_DELETED, {
        recipientEmail: buyerEmail,
        title: 'Produit non disponible',
        message: `${product.name} n'est plus disponible`,
        product,
        icon: '❌'
      });
    });
  }

  // Obtenir les notifications d'un utilisateur
  getUserNotifications(userEmail) {
    const notifications = JSON.parse(localStorage.getItem('orderNotifications') || '[]');
    return notifications
      .filter(n => n.recipientEmail === userEmail)
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }

  // Marquer comme lu
  markAsRead(notificationId) {
    const notifications = JSON.parse(localStorage.getItem('orderNotifications') || '[]');
    const updated = notifications.map(n => 
      n.id === notificationId ? { ...n, read: true } : n
    );
    localStorage.setItem('orderNotifications', JSON.stringify(updated));
  }

  // Marquer toutes comme lues pour un utilisateur
  markAllAsRead(userEmail) {
    const notifications = JSON.parse(localStorage.getItem('orderNotifications') || '[]');
    const updated = notifications.map(n => 
      n.recipientEmail === userEmail ? { ...n, read: true } : n
    );
    localStorage.setItem('orderNotifications', JSON.stringify(updated));
  }

  // Supprimer une notification
  deleteNotification(notificationId) {
    const notifications = JSON.parse(localStorage.getItem('orderNotifications') || '[]');
    const updated = notifications.filter(n => n.id !== notificationId);
    localStorage.setItem('orderNotifications', JSON.stringify(updated));
  }

  // Compter les notifications non lues
  getUnreadCount(userEmail) {
    const notifications = this.getUserNotifications(userEmail);
    return notifications.filter(n => !n.read).length;
  }
}

export default new NotificationService();