import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import notificationService from '../../services/notificationService';

const UserNotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const { user } = useSelector(state => state.auth);

  useEffect(() => {
    loadNotifications();
    // Marquer toutes les notifications comme lues quand on ouvre la page
    if (user?.email) {
      notificationService.markAllAsRead(user.email);
    }
  }, [user?.email]);

  const loadNotifications = () => {
    const userNotifications = notificationService.getUserNotifications(user?.email);
    setNotifications(userNotifications);
    
    // Marquer comme lues après chargement
    setTimeout(() => {
      if (user?.email) {
        notificationService.markAllAsRead(user.email);
        // Recharger pour mettre à jour l'affichage
        const updatedNotifications = notificationService.getUserNotifications(user?.email);
        setNotifications(updatedNotifications);
      }
    }, 1000);
  };

  const handleMarkAsRead = (notificationId) => {
    notificationService.markAsRead(notificationId);
    loadNotifications();
  };

  const handleMarkAllAsRead = () => {
    notificationService.markAllAsRead(user?.email);
    loadNotifications();
  };

  const handleDelete = (notificationId) => {
    notificationService.deleteNotification(notificationId);
    loadNotifications();
  };

  const getNotificationIcon = (type) => {
    const icons = {
      new_order: '📦',
      order_status: '🔄',
      new_message: '💬',
      product_added: '🆕',
      product_modified: '✏️',
      product_deleted: '❌'
    };
    return icons[type] || '🔔';
  };

  const getNotificationColor = (type) => {
    const colors = {
      new_order: 'border-l-blue-500 bg-blue-50',
      order_status: 'border-l-green-500 bg-green-50',
      new_message: 'border-l-purple-500 bg-purple-50',
      product_added: 'border-l-emerald-500 bg-emerald-50',
      product_modified: 'border-l-yellow-500 bg-yellow-50',
      product_deleted: 'border-l-red-500 bg-red-50'
    };
    return colors[type] || 'border-l-gray-500 bg-gray-50';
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
              Mes Notifications ({notifications.length})
            </h1>
            {unreadCount > 0 && (
              <p className="text-sm text-gray-600 mt-1">
                {unreadCount} notification{unreadCount > 1 ? 's' : ''} non lue{unreadCount > 1 ? 's' : ''}
              </p>
            )}
          </div>
          
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllAsRead}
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
                Vous recevrez ici les notifications sur vos commandes, nouveaux produits et messages.
              </p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={`bg-white rounded-lg shadow-sm border p-6 ${
                  !notification.read ? `border-l-4 ${getNotificationColor(notification.type)}` : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="text-3xl">
                      {notification.icon || getNotificationIcon(notification.type)}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="font-semibold text-gray-900">
                          {notification.title || notification.message}
                        </h3>
                        {!notification.read && (
                          <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                            Nouveau
                          </span>
                        )}
                      </div>
                      
                      <p className="text-gray-700 mb-2">
                        {notification.message}
                      </p>
                      
                      <p className="text-sm text-gray-500 mb-3">
                        {formatDate(notification.timestamp)}
                      </p>
                      
                      {/* Détails spécifiques selon le type */}
                      {notification.order && (
                        <div className="bg-gray-50 rounded-lg p-4 mb-3">
                          <h4 className="font-medium text-gray-900 mb-2">Détails de la commande :</h4>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-gray-600">Produit :</span>
                              <span className="ml-2 font-medium">{notification.order.productName}</span>
                            </div>
                            <div>
                              <span className="text-gray-600">Statut :</span>
                              <span className="ml-2 font-medium">{notification.order.status}</span>
                            </div>
                            {notification.order.totalPrice && (
                              <div>
                                <span className="text-gray-600">Total :</span>
                                <span className="ml-2 font-medium text-green-600">
                                  {notification.order.totalPrice?.toLocaleString()} FCFA
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {notification.product && (
                        <div className="bg-gray-50 rounded-lg p-4 mb-3">
                          <h4 className="font-medium text-gray-900 mb-2">Produit concerné :</h4>
                          <div className="flex items-center space-x-3">
                            {notification.product.images?.[0] && (
                              <img 
                                src={notification.product.images[0]} 
                                alt={notification.product.name}
                                className="w-12 h-12 object-cover rounded"
                              />
                            )}
                            <div>
                              <p className="font-medium">{notification.product.name}</p>
                              <p className="text-sm text-gray-600">{notification.product.price} FCFA</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {notification.messagePreview && (
                        <div className="bg-gray-50 rounded-lg p-3 mb-3">
                          <p className="text-sm text-gray-700">"{notification.messagePreview}"</p>
                        </div>
                      )}

                      {/* Actions selon le type */}
                      <div className="flex space-x-2">
                        {notification.type === 'order_status' && notification.order && (
                          <Link
                            to="/orders"
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                          >
                            Voir mes commandes →
                          </Link>
                        )}
                        {notification.type === 'new_message' && (
                          <Link
                            to="/messages"
                            className="text-purple-600 hover:text-purple-800 text-sm font-medium"
                          >
                            Voir le message →
                          </Link>
                        )}
                        {notification.product && ['product_added', 'product_modified'].includes(notification.type) && (
                          <Link
                            to={`/products/${notification.product._id}`}
                            className="text-green-600 hover:text-green-800 text-sm font-medium"
                          >
                            Voir le produit →
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2 ml-4">
                    {!notification.read && (
                      <button
                        onClick={() => handleMarkAsRead(notification.id)}
                        className="text-blue-600 hover:text-blue-800 text-sm"
                        title="Marquer comme lu"
                      >
                        ✓
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(notification.id)}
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

export default UserNotificationsPage;