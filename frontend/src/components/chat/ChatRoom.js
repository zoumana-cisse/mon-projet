import React, { useState, useEffect, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { toast } from 'react-hot-toast';
import useSocket from '../../hooks/useSocket';

const ChatRoom = ({ otherUserId, otherUserName, productName, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const { user } = useSelector(state => state.auth);
  const { sendMessage: socketSendMessage, onNewMessage, offNewMessage } = useSocket();
  
  const chatId = [user?.email, otherUserId].sort().join('-');

  const loadMessages = useCallback(() => {
    const allChats = JSON.parse(localStorage.getItem('chats') || '{}');
    const chatMessages = allChats[chatId] || [];
    setMessages(chatMessages);
  }, [chatId]);

  useEffect(() => {
    loadMessages();
    // Handler stable pour les nouveaux messages
    const handleNewMessage = (data) => {
      if (data.chatId === chatId) {
        setMessages(prev => [...prev, data.message]);
        const allChats = JSON.parse(localStorage.getItem('chats') || '{}');
        if (!allChats[chatId]) allChats[chatId] = [];
        allChats[chatId].push(data.message);
        localStorage.setItem('chats', JSON.stringify(allChats));
      }
    };
    onNewMessage(handleNewMessage);
    return () => {
      offNewMessage();
    };
  }, [chatId, loadMessages, onNewMessage, offNewMessage]);

  const sendMessage = () => {
    if (!newMessage.trim()) return;

    const message = {
      id: Date.now().toString(),
      senderId: user?.email,
      senderName: `${user?.firstName} ${user?.lastName}`,
      text: newMessage,
      timestamp: new Date().toISOString()
    };

    const allChats = JSON.parse(localStorage.getItem('chats') || '{}');
    if (!allChats[chatId]) {
      allChats[chatId] = [];
      // Premier message - ajouter un message d'accueil
      const welcomeMessage = {
        id: (Date.now() - 1).toString(),
        senderId: user?.email,
        senderName: `${user?.firstName} ${user?.lastName}`,
        text: `Bonjour ! Je suis intéressé(e) par votre produit "${productName}". Pouvez-vous me donner plus d'informations ?`,
        timestamp: new Date(Date.now() - 1000).toISOString()
      };
      allChats[chatId].push(welcomeMessage);
      setMessages([welcomeMessage]);
    }
    
    allChats[chatId].push(message);
    localStorage.setItem('chats', JSON.stringify(allChats));

    setMessages(prev => [...prev, message]);
    setNewMessage('');
    
    // Envoyer via Socket.io
    socketSendMessage(chatId, message, otherUserId);
    
    toast.success('Message envoyé !');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-md mx-4 h-96 flex flex-col">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4 rounded-t-lg flex justify-between items-center">
          <div>
            <h3 className="font-semibold">💬 {otherUserName}</h3>
            <p className="text-sm opacity-90">📦 Produit: {productName}</p>
          </div>
          <button onClick={onClose} className="text-white hover:text-gray-200">
            ✕
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          {messages.length === 0 ? (
            <p className="text-gray-500 text-center">Aucun message. Commencez la conversation !</p>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.senderId === user?.id ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-3 py-2 rounded-lg ${
                    message.senderId === user?.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-800'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {new Date(message.timestamp).toLocaleTimeString('fr-FR', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Input */}
        <div className="p-4 border-t">
          <div className="flex gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Tapez votre message..."
              className="flex-1 border rounded px-3 py-2 text-sm"
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            />
            <button
              onClick={sendMessage}
              disabled={!newMessage.trim()}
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

export default ChatRoom;