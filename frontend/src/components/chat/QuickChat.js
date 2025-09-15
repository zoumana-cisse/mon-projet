import React, { useState } from 'react';
import { FiMessageCircle, FiSend, FiX } from 'react-icons/fi';
import { useSelector } from 'react-redux';
import { toast } from 'react-hot-toast';

const QuickChat = ({ sellerId, sellerName, productName }) => {
  const [showChat, setShowChat] = useState(false);
  const [message, setMessage] = useState('');
  const { user, isAuthenticated } = useSelector(state => state.auth);

  const sendMessage = () => {
    if (!isAuthenticated) {
      toast.error('Connectez-vous pour envoyer un message');
      return;
    }

    if (!message.trim()) return;

    const chatId = [user.email, sellerName].sort().join('-');
    const newMessage = {
      id: Date.now().toString(),
      senderId: user.email,
      senderName: `${user.firstName} ${user.lastName}`,
      text: message,
      timestamp: new Date().toISOString(),
      productName
    };

    try {
      const allChats = JSON.parse(localStorage.getItem('chats') || '{}');
      if (!allChats[chatId]) allChats[chatId] = [];
      allChats[chatId].push(newMessage);
      localStorage.setItem('chats', JSON.stringify(allChats));

      // Notifier le vendeur
      if (window.addNotification) {
        window.addNotification({
          type: 'message',
          message: `Nouveau message de ${user.firstName} ${user.lastName}`,
          senderName: `${user.firstName} ${user.lastName}`,
          productName
        });
      }

      setMessage('');
      setShowChat(false);
      toast.success('Message envoyé');
    } catch (error) {
      toast.error('Erreur envoi message');
    }
  };

  return (
    <>
      <button
        onClick={() => setShowChat(true)}
        className="w-full flex items-center justify-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
      >
        <FiMessageCircle size={16} />
        <span>Message</span>
      </button>

      {showChat && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 max-w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold">Message à {sellerName}</h3>
              <button onClick={() => setShowChat(false)}>
                <FiX size={20} />
              </button>
            </div>
            
            <div className="mb-4">
              <p className="text-sm text-gray-600">Concernant: {productName}</p>
            </div>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Votre message..."
              className="w-full border rounded p-3 h-24 resize-none"
            />

            <div className="flex justify-end space-x-2 mt-4">
              <button
                onClick={() => setShowChat(false)}
                className="px-4 py-2 border rounded hover:bg-gray-50"
              >
                Annuler
              </button>
              <button
                onClick={sendMessage}
                disabled={!message.trim()}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 flex items-center space-x-2"
              >
                <FiSend size={16} />
                <span>Envoyer</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default QuickChat;