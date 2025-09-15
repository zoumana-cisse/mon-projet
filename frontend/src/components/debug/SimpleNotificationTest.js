import React from 'react';
import { useSelector } from 'react-redux';
import { toast } from 'react-hot-toast';

const SimpleNotificationTest = () => {
  const { user } = useSelector(state => state.auth);

  const testNotification = () => {
    // Créer une notification de test
    const testOrder = {
      id: Date.now().toString(),
      productName: 'Test Produit',
      buyerName: 'Test Acheteur',
      sellerId: user?.email,
      totalPrice: 5000
    };

    // Stocker dans localStorage
    const notifications = JSON.parse(localStorage.getItem('orderNotifications') || '[]');
    notifications.push({
      id: Date.now().toString(),
      type: 'new_order',
      order: testOrder,
      recipientEmail: user?.email,
      message: `Test: Nouvelle commande de ${testOrder.buyerName} pour ${testOrder.productName}`,
      timestamp: new Date().toISOString(),
      read: false
    });
    localStorage.setItem('orderNotifications', JSON.stringify(notifications));

    toast.success('🔔 Notification de test créée !');
    console.log('Notification créée pour:', user?.email);
  };

  const showToast = () => {
    toast.success('📦 Test notification directe !', {
      duration: 5000,
      position: 'top-right'
    });
  };

  return (
    <div className="fixed top-4 right-4 z-50 bg-yellow-100 border-2 border-yellow-500 rounded-lg p-4 space-y-2">
      <h3 className="font-bold text-yellow-800">🧪 Test Notifications</h3>
      <div className="text-xs text-yellow-700">
        Utilisateur: {user?.email}
      </div>
      <div className="space-y-1">
        <button 
          onClick={testNotification}
          className="w-full bg-yellow-500 text-white py-1 px-2 rounded text-xs hover:bg-yellow-600"
        >
          Créer notification test
        </button>
        <button 
          onClick={showToast}
          className="w-full bg-blue-500 text-white py-1 px-2 rounded text-xs hover:bg-blue-600"
        >
          Test toast direct
        </button>
      </div>
    </div>
  );
};

export default SimpleNotificationTest;