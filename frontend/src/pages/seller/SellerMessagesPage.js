import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

const SellerMessagesPage = () => {
  const [messages, setMessages] = useState([]);
  const [orders, setOrders] = useState([]);
  const { user } = useSelector(state => state.auth);

  useEffect(() => {
    // Charger TOUS les messages et commandes pour debug
    const allMessages = JSON.parse(localStorage.getItem('chatMessages') || '[]');
    const allOrders = JSON.parse(localStorage.getItem('orders') || '[]');
    
    console.log('User ID:', user?.id);
    console.log('Tous les messages:', allMessages);
    console.log('Toutes les commandes:', allOrders);
    
    // Filtrer par tous les IDs possibles du vendeur
    const possibleIds = [user?.id, user?._id, 'seller1'];
    const sellerMessages = allMessages.filter(msg => 
      possibleIds.includes(msg.receiverId)
    );
    const sellerOrders = allOrders.filter(order => 
      possibleIds.includes(order.sellerId)
    );
    
    console.log('Messages filtrés:', sellerMessages);
    console.log('Commandes filtrées:', sellerOrders);
    
    setMessages(sellerMessages);
    setOrders(sellerOrders);
  }, [user?.id]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Messages et Commandes</h1>
        
        {/* Debug info */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-yellow-800 mb-2">Info Debug:</h3>
          <p className="text-sm text-yellow-700">Votre ID: {user?.id}</p>
          <p className="text-sm text-yellow-700">Messages totaux: {JSON.parse(localStorage.getItem('chatMessages') || '[]').length}</p>
          <p className="text-sm text-yellow-700">Commandes totales: {JSON.parse(localStorage.getItem('orders') || '[]').length}</p>
          <p className="text-sm text-yellow-700">Messages pour vous: {messages.length}</p>
          <p className="text-sm text-yellow-700">Commandes pour vous: {orders.length}</p>
        </div>

        {/* Messages reçus */}
        <div className="bg-white rounded-lg shadow-sm border mb-8">
          <div className="px-6 py-4 border-b">
            <h2 className="text-xl font-semibold">Messages reçus ({messages.length})</h2>
          </div>
          <div className="p-6">
            {messages.length > 0 ? (
              <div className="space-y-4">
                {messages.map((message) => (
                  <div key={message.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-900">{message.senderName}</h3>
                        <p className="text-sm text-gray-600">Produit: {message.productName}</p>
                      </div>
                      <span className="text-sm text-gray-500">
                        {new Date(message.timestamp).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                    <p className="text-gray-800 bg-gray-50 p-3 rounded">{message.text}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">Aucun message reçu</p>
            )}
          </div>
        </div>

        {/* Commandes reçues */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="px-6 py-4 border-b">
            <h2 className="text-xl font-semibold">Commandes reçues ({orders.length})</h2>
          </div>
          <div className="p-6">
            {orders.length > 0 ? (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{order.buyerName}</h3>
                        <p className="text-sm text-gray-600">Produit: {order.productName}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-bold text-green-600">
                          {order.totalPrice.toLocaleString()} FCFA
                        </span>
                        <p className="text-sm text-gray-500">
                          {new Date(order.createdAt).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <span className="text-sm text-gray-600">Quantité: </span>
                        <span className="font-medium">{order.quantity}</span>
                      </div>
                      <div>
                        <span className="text-sm text-gray-600">Prix unitaire: </span>
                        <span className="font-medium">{order.productPrice} FCFA</span>
                      </div>
                    </div>

                    {order.message && (
                      <div className="mb-3">
                        <p className="text-sm text-gray-600 mb-1">Message du client:</p>
                        <p className="text-gray-800 bg-gray-50 p-2 rounded text-sm">{order.message}</p>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <button className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700">
                        Accepter
                      </button>
                      <button className="bg-red-600 text-white px-4 py-2 rounded text-sm hover:bg-red-700">
                        Refuser
                      </button>
                      <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700">
                        Répondre
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">Aucune commande reçue</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerMessagesPage;