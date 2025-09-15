import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import ChatRoom from '../../components/chat/ChatRoom';

const SellerChatsPage = () => {
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const { user } = useSelector(state => state.auth);

  useEffect(() => {
    loadChats();
    const interval = setInterval(loadChats, 3000); // Actualiser toutes les 3 secondes
    return () => clearInterval(interval);
  }, [user?.id]);

  const loadChats = () => {
    const allChats = JSON.parse(localStorage.getItem('chats') || '{}');
    const sellerChats = [];

    Object.keys(allChats).forEach(chatId => {
      if (chatId.includes(user?.email)) {
        const messages = allChats[chatId];
        if (messages.length > 0) {
          const lastMessage = messages[messages.length - 1];
          const otherUserId = chatId.split('-').find(id => id !== user?.email);
          
          sellerChats.push({
            chatId,
            otherUserId,
            lastMessage,
            messages,
            unreadCount: messages.filter(m => m.senderId !== user?.email && !m.read).length
          });
        }
      }
    });

    // Trier par dernier message
    sellerChats.sort((a, b) => new Date(b.lastMessage.timestamp) - new Date(a.lastMessage.timestamp));
    setChats(sellerChats);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Mes Conversations ({chats.length})
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Liste des conversations */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-4 border-b">
                <h2 className="font-semibold">Conversations actives</h2>
              </div>
              <div className="divide-y">
                {chats.length === 0 ? (
                  <div className="p-6 text-center text-gray-500">
                    <p>Aucune conversation</p>
                    <p className="text-sm">Les acheteurs vous contacteront ici</p>
                  </div>
                ) : (
                  chats.map((chat) => (
                    <div
                      key={chat.chatId}
                      onClick={() => setSelectedChat(chat)}
                      className={`p-4 cursor-pointer hover:bg-gray-50 ${
                        selectedChat?.chatId === chat.chatId ? 'bg-blue-50 border-r-4 border-blue-500' : ''
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                              {chat.lastMessage.senderName?.[0] || 'A'}
                            </div>
                            <div>
                              <p className="font-medium text-sm">
                                {chat.lastMessage.senderName || 'Acheteur'}
                              </p>
                              {chat.unreadCount > 0 && (
                                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                                  {chat.unreadCount} nouveau{chat.unreadCount > 1 ? 'x' : ''}
                                </span>
                              )}
                            </div>
                          </div>
                          <p className="text-sm text-gray-600 mt-1 truncate">
                            {chat.lastMessage.text}
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            {new Date(chat.lastMessage.timestamp).toLocaleString('fr-FR')}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Zone de chat */}
          <div className="lg:col-span-2">
            {selectedChat ? (
              <div className="bg-white rounded-lg shadow-sm border h-96">
                <div className="p-4 border-b bg-blue-600 text-white rounded-t-lg">
                  <h3 className="font-semibold">
                    Conversation avec {selectedChat.lastMessage.senderName || 'Acheteur'}
                  </h3>
                  <p className="text-sm opacity-90">
                    {selectedChat.messages.length} message{selectedChat.messages.length > 1 ? 's' : ''}
                  </p>
                </div>
                
                <div className="h-64 overflow-y-auto p-4 space-y-3">
                  {selectedChat.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.senderId === user?.email ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs px-3 py-2 rounded-lg ${
                          message.senderId === user?.email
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
                  ))}
                </div>

                <div className="p-4 border-t">
                  <ChatInput 
                    chatId={selectedChat.chatId}
                    otherUserId={selectedChat.otherUserId}
                    onMessageSent={loadChats}
                  />
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm border h-96 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <div className="text-4xl mb-4">💬</div>
                  <p>Sélectionnez une conversation</p>
                  <p className="text-sm">pour commencer à répondre</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Composant pour envoyer des messages
const ChatInput = ({ chatId, otherUserId, onMessageSent }) => {
  const [message, setMessage] = useState('');
  const { user } = useSelector(state => state.auth);

  const sendMessage = () => {
    if (!message.trim()) return;

    const newMessage = {
      id: Date.now().toString(),
      senderId: user?.email,
      senderName: `${user?.firstName} ${user?.lastName}`,
      text: message,
      timestamp: new Date().toISOString()
    };

    const allChats = JSON.parse(localStorage.getItem('chats') || '{}');
    if (!allChats[chatId]) allChats[chatId] = [];
    allChats[chatId].push(newMessage);
    localStorage.setItem('chats', JSON.stringify(allChats));

    setMessage('');
    onMessageSent();
  };

  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Tapez votre réponse..."
        className="flex-1 border rounded px-3 py-2 text-sm"
        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
      />
      <button
        onClick={sendMessage}
        disabled={!message.trim()}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        Envoyer
      </button>
    </div>
  );
};

export default SellerChatsPage;