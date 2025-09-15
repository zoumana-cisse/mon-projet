import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useSelector } from 'react-redux';
import { FiSend, FiX } from 'react-icons/fi';
import axios from 'axios';

const ChatWindow = ({ conversation, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const { user, token } = useSelector(state => state.auth);

  const otherUser = conversation?.participants?.find(p => p._id !== user?.id);

  const fetchMessages = useCallback(async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/messages/conversations/${conversation._id}/messages`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessages(response.data.data || []);
    } catch (error) {
      console.error('Erreur lors du chargement des messages:', error);
    }
  }, [conversation._id, token]);

  const markAsRead = useCallback(async () => {
    try {
      await axios.put(
        `${process.env.REACT_APP_API_URL}/messages/conversations/${conversation._id}/read`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (error) {
      console.error('Erreur lors du marquage comme lu:', error);
    }
  }, [conversation._id, token]);

  useEffect(() => {
    if (conversation?._id) {
      fetchMessages();
      markAsRead();
    }
  }, [conversation, fetchMessages, markAsRead]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || loading) return;

    setLoading(true);
    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/messages/conversations/${conversation._id}/messages`,
        { content: newMessage },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessages(prev => [...prev, response.data.data]);
      setNewMessage('');
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 w-80 h-96 bg-white rounded-lg shadow-xl border border-gray-200 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b bg-africa-gold text-white rounded-t-lg">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-africa-gold font-semibold">
            {otherUser?.firstName?.[0]}{otherUser?.lastName?.[0]}
          </div>
          <span className="font-medium">
            {otherUser?.firstName} {otherUser?.lastName}
          </span>
        </div>
        <button onClick={onClose} className="hover:bg-africa-orange rounded p-1">
          <FiX size={18} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {messages.map((message) => (
          <div
            key={message._id}
            className={`flex ${message.sender._id === user?.id ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                message.sender._id === user?.id
                  ? 'bg-africa-gold text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}
            >
              <p>{message.content}</p>
              <p className={`text-xs mt-1 ${
                message.sender._id === user?.id ? 'text-africa-light' : 'text-gray-500'
              }`}>
                {new Date(message.createdAt).toLocaleTimeString('fr-FR', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={sendMessage} className="p-3 border-t">
        <div className="flex space-x-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Tapez votre message..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-africa-gold text-sm"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !newMessage.trim()}
            className="px-3 py-2 bg-africa-gold text-white rounded-lg hover:bg-africa-orange disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FiSend size={16} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatWindow;