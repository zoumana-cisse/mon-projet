import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { toast } from 'react-hot-toast';

const SimpleChat = ({ product, onClose }) => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user, isAuthenticated } = useSelector(state => state.auth);

  const quickMessages = [
    `Bonjour, je suis intéressé par ${product.name}`,
    'Quel est le prix pour une grande quantité ?',
    'Quels sont vos délais de livraison ?',
    'Pouvez-vous me donner plus d\'informations ?'
  ];

  const sendMessage = async (messageText) => {
    if (!isAuthenticated) {
      toast.error('Connectez-vous pour envoyer un message');
      return;
    }

    if (!messageText.trim()) return;

    setLoading(true);
    try {
      const newMessage = {
        id: Date.now().toString(),
        text: messageText,
        senderId: user.id,
        senderName: `${user.firstName} ${user.lastName}`,
        receiverId: product.seller?._id || 'seller1',
        receiverName: product.seller?.firstName || 'Vendeur',
        productId: product._id,
        productName: product.name,
        timestamp: new Date().toISOString()
      };

      // Stocker dans localStorage
      const existingMessages = JSON.parse(localStorage.getItem('chatMessages') || '[]');
      existingMessages.push(newMessage);
      localStorage.setItem('chatMessages', JSON.stringify(existingMessages));

      setMessages([...messages, newMessage]);
      setMessage('');
      toast.success('Message envoyé !');
    } catch (error) {
      toast.error('Erreur lors de l\'envoi');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4 max-h-96">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">
            Contacter le vendeur
          </h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            ✕
          </button>
        </div>

        <div className="mb-4 p-3 bg-gray-50 rounded">
          <div className="text-sm text-gray-600">Produit: {product.name}</div>
          <div className="text-sm text-gray-600">
            Vendeur: {product.seller?.firstName || 'Vendeur'}
          </div>
        </div>

        {/* Messages rapides */}
        <div className="mb-4">
          <div className="text-sm font-medium mb-2">Messages rapides:</div>
          <div className="space-y-1">
            {quickMessages.map((msg, index) => (
              <button
                key={index}
                onClick={() => sendMessage(msg)}
                disabled={loading}
                className="w-full text-left p-2 text-sm bg-gray-50 hover:bg-gray-100 rounded border disabled:opacity-50"
              >
                {msg}
              </button>
            ))}
          </div>
        </div>

        {/* Messages envoyés */}
        {messages.length > 0 && (
          <div className="mb-4 max-h-32 overflow-y-auto">
            <div className="text-sm font-medium mb-2">Messages envoyés:</div>
            {messages.map((msg) => (
              <div key={msg.id} className="p-2 bg-blue-50 rounded mb-1 text-sm">
                {msg.text}
              </div>
            ))}
          </div>
        )}

        {/* Message personnalisé */}
        <div className="space-y-2">
          <div className="text-sm font-medium">Votre message:</div>
          <div className="flex gap-2">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Écrivez votre message..."
              className="flex-1 border rounded px-3 py-2 text-sm"
              onKeyPress={(e) => e.key === 'Enter' && sendMessage(message)}
              disabled={loading}
            />
            <button
              onClick={() => sendMessage(message)}
              disabled={loading || !message.trim()}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
            >
              Envoyer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimpleChat;