import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

const SellerNotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const { user } = useSelector(state => state.auth);

  useEffect(() => {
    loadNotifications();
    // Marquer toutes les notifications comme lues quand on ouvre la page
    if (user?.email) {
      setTimeout(() => {
        markAllAsRead();
      }, 1000);
    }
  }, [user?.email]);

  const loadNotifications = () => {
    const allNotifications = JSON.parse(localStorage.getItem('orderNotifications') || '[]');
    const myNotifications = allNotifications.filter(n => n.recipientEmail === user?.email);
    
    // Trier par date (plus récent en premier)
    myNotifications.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    setNotifications(myNotifications);
  };

  const markAsRead = (notificationId) => {
    const allNotifications = JSON.parse(localStorage.getItem('orderNotifications') || '[]');
    const updatedNotifications = allNotifications.map(n => 
      n.id === notificationId ? { ...n, read: true } : n
    );
    localStorage.setItem('orderNotifications', JSON.stringify(updatedNotifications));
    loadNotifications();
  };

  const markAllAsRead = () => {
    const allNotifications = JSON.parse(localStorage.getItem('orderNotifications') || '[]');
    const updatedNotifications = allNotifications.map(n => 
      n.recipientEmail === user?.email ? { ...n, read: true } : n
    );
    localStorage.setItem('orderNotifications', JSON.stringify(updatedNotifications));
    loadNotifications();
  };

  const deleteNotification = (notificationId) => {
    const allNotifications = JSON.parse(localStorage.getItem('orderNotifications') || '[]');
    const updatedNotifications = allNotifications.filter(n => n.id !== notificationId);
    localStorage.setItem('orderNotifications', JSON.stringify(updatedNotifications));
    loadNotifications();
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'new_order':
        return '📦';
      case 'order_update':
        return '🔄';
      case 'payment':
        return '💰';
      default:
        return '🔔';
    }
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      return 'Il y a quelques minutes';
    } else if (diffInHours < 24) {
      return `Il y a ${Math.floor(diffInHours)} heure${Math.floor(diffInHours) > 1 ? 's' : ''}`;
    } else {
      return date.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Notifications ({notifications.length})
            </h1>
            {unreadCount > 0 && (
              <p className="text-sm text-gray-600 mt-1">
                {unreadCount} notification{unreadCount > 1 ? 's' : ''} non lue{unreadCount > 1 ? 's' : ''}
              </p>
            )}
          </div>
          
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Tout marquer comme lu
            </button>
          )}
        </div>

        <div className="space-y-4">
          {notifications.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm border p-8 text-center">
              <div className="text-6xl mb-4">🔔</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Aucune notification
              </h3>
              <p className="text-gray-600">
                Vous recevrez ici les notifications de nouvelles commandes et autres événements importants.
              </p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={`bg-white rounded-lg shadow-sm border p-6 ${
                  !notification.read ? 'border-l-4 border-l-blue-500 bg-blue-50' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="text-3xl">
                      {getNotificationIcon(notification.type)}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-semibold text-gray-900">
                          {notification.message}
                        </h3>
                        {!notification.read && (
                          <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                            Nouveau
                          </span>
                        )}
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-3">
                        {formatDate(notification.timestamp)}
                      </p>
                      
                      {notification.order && (
                        <div className="bg-gray-50 rounded-lg p-4">
                          <h4 className="font-medium text-gray-900 mb-2">Détails de la commande :</h4>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-gray-600">Produit :</span>
                              <span className="ml-2 font-medium">{notification.order.productName}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Client :</span>
                              <span className="ml-2 font-medium">{notification.order.buyerName}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Quantité :</span>
                              <span className="ml-2 font-medium">{notification.order.quantity}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Total :</span>
                              <span className="ml-2 font-medium text-green-600">
                                {notification.order.totalPrice?.toLocaleString()} FCFA
                              </span>
                            </div>
                          </div>
                          
                          {notification.order.message && (
                            <div className="mt-3">
                              <span className="text-gray-600 text-sm">Message du client :</span>
                              <p className="mt-1 text-sm bg-white p-2 rounded border">
                                {notification.order.message}
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex space-x-2 ml-4">
                    {!notification.read && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="text-blue-600 hover:text-blue-800 text-sm"
                        title="Marquer comme lu"
                      >
                        ✓
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(notification.id)}
                      className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
                      title="Supprimer cette notification"
                    >
                      &times;
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default SellerNotificationsPage;