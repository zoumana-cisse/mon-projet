import React from 'react';
import { toast } from 'react-hot-toast';

const DirectNotificationTest = () => {
  const createDirectNotification = () => {
    console.log('🧪 CRÉATION NOTIFICATION DIRECTE');
    
    // Créer notification directement
    const notification = {
      id: Date.now().toString(),
      type: 'new_order',
      order: {
        productName: 'Test Direct',
        buyerName: 'Acheteur Test'
      },
      recipientEmail: 'ceceduonamou1@gmail.com',
      message: 'TEST DIRECT: Nouvelle commande de Acheteur Test pour Test Direct',
      timestamp: new Date().toISOString(),
      read: false
    };
    
    const notifications = JSON.parse(localStorage.getItem('orderNotifications') || '[]');
    notifications.push(notification);
    localStorage.setItem('orderNotifications', JSON.stringify(notifications));
    
    console.log('✅ NOTIFICATION CRÉÉE:', notification);
    console.log('💾 TOTAL NOTIFICATIONS:', notifications.length);
    
    toast.success('🧪 Notification test créée pour le vendeur !');
  };

  return (
    <div className="fixed bottom-4 left-4 z-50">
      <button
        onClick={createDirectNotification}
        className="bg-red-500 text-white px-4 py-2 rounded shadow-lg hover:bg-red-600"
      >
        🧪 Test Direct Notification
      </button>
    </div>
  );
};

export default DirectNotificationTest;