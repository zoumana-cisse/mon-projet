import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

const NotificationDebugger = () => {
  const [notifications, setNotifications] = useState([]);
  const [socketStatus, setSocketStatus] = useState('Déconnecté');
  const { user } = useSelector(state => state.auth);

  useEffect(() => {
    const checkNotifications = () => {
      const allNotifications = JSON.parse(localStorage.getItem('orderNotifications') || '[]');
      setNotifications(allNotifications);
    };

    checkNotifications();
    const interval = setInterval(checkNotifications, 1000);
    return () => clearInterval(interval);
  }, []);

  const clearNotifications = () => {
    localStorage.removeItem('orderNotifications');
    setNotifications([]);
  };

  const createTestNotification = () => {
    const testNotif = {
      id: Date.now().toString(),
      type: 'new_order',
      order: {
        productName: 'Test Produit',
        buyerName: 'Test Acheteur',
        totalPrice: 5000
      },
      recipientEmail: user?.email,
      message: `Test notification pour ${user?.firstName}`,
      timestamp: new Date().toISOString(),
      read: false
    };

    const existing = JSON.parse(localStorage.getItem('orderNotifications') || '[]');
    existing.push(testNotif);
    localStorage.setItem('orderNotifications', JSON.stringify(existing));
  };

  return (
    <div className="fixed bottom-4 left-4 z-50 bg-white border-2 border-green-500 rounded-lg p-4 max-w-sm shadow-lg max-h-96 overflow-y-auto">
      <h3 className="font-bold text-green-600 mb-2">🔔 Debug Notifications</h3>
      
      <div className="space-y-2 text-xs">
        <div>
          <strong>Utilisateur:</strong> {user?.email}
        </div>
        <div>
          <strong>Socket:</strong> {socketStatus}
        </div>
        <div>
          <strong>Notifications:</strong> {notifications.length}
        </div>
        
        <div className="space-y-1">
          <button 
            onClick={createTestNotification}
            className="w-full bg-green-500 text-white py-1 px-2 rounded text-xs"
          >
            Créer test notification
          </button>
          <button 
            onClick={clearNotifications}
            className="w-full bg-red-500 text-white py-1 px-2 rounded text-xs"
          >
            Vider notifications
          </button>
        </div>
        
        {notifications.length > 0 && (
          <div className="bg-gray-100 p-2 rounded max-h-32 overflow-y-auto">
            <h4 className="font-semibold text-gray-800 mb-1">Notifications:</h4>
            {notifications.map((notif, index) => (
              <div key={index} className="text-xs mb-1 p-1 bg-white rounded">
                <div><strong>Pour:</strong> {notif.recipientEmail}</div>
                <div><strong>Message:</strong> {notif.message}</div>
                <div><strong>Lu:</strong> {notif.read ? '✅' : '❌'}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationDebugger;