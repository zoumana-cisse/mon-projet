import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { FiMessageCircle } from 'react-icons/fi';
import axios from 'axios';
import ChatWindow from './ChatWindow';

const ChatButton = ({ sellerId, sellerName }) => {
  const [showChat, setShowChat] = useState(false);
  const [conversation, setConversation] = useState(null);
  const [loading, setLoading] = useState(false);
  const { user, token, isAuthenticated } = useSelector(state => state.auth);

  const startChat = async () => {
    if (!isAuthenticated) {
      alert('Veuillez vous connecter pour envoyer un message');
      return;
    }

    if (user?.id === sellerId) {
      alert('Vous ne pouvez pas vous envoyer un message');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/messages/conversations`,
        { recipientId: sellerId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setConversation(response.data.data);
      setShowChat(true);
    } catch (error) {
      console.error('Erreur lors de la création de la conversation:', error);
      alert('Erreur lors de l\'ouverture du chat');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={startChat}
        disabled={loading}
        className="flex items-center space-x-2 px-4 py-2 bg-africa-green text-white rounded-lg hover:bg-green-600 disabled:opacity-50"
      >
        <FiMessageCircle size={18} />
        <span>{loading ? 'Ouverture...' : `Contacter ${sellerName}`}</span>
      </button>

      {showChat && conversation && (
        <ChatWindow
          conversation={conversation}
          onClose={() => setShowChat(false)}
        />
      )}
    </>
  );
};

export default ChatButton;