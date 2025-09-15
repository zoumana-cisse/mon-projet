import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

const MessagesPage = () => {
  const [conversations, setConversations] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const { user } = useSelector(state => state.auth);

  useEffect(() => {
    loadConversations();
    const interval = setInterval(loadConversations, 2000);
    return () => clearInterval(interval);
  }, [user?.email]);

  const loadConversations = () => {
    let allChats;
    try {
      allChats = JSON.parse(localStorage.getItem('chats') || '{}');
    } catch {
      allChats = {};
    }
    const userConversations = [];

    Object.keys(allChats).forEach(chatId => {
      if (chatId.includes(user?.email)) {
        const messages = allChats[chatId];
        if (messages.length > 0) {
          const lastMessage = messages[messages.length - 1];
          const otherUserEmail = chatId.split('-').find(email => email !== user?.email);
          
          userConversations.push({
            chatId,
            otherUserEmail,
            lastMessage,
            messages,
            unreadCount: messages.filter(m => m.senderId !== user?.email && !m.read).length
          });
        }
      }
    });

    userConversations.sort((a, b) => new Date(b.lastMessage.timestamp) - new Date(a.lastMessage.timestamp));
    setConversations(userConversations);
  };

  const markChatAsRead = (chatId) => {
    const allChats = JSON.parse(localStorage.getItem('chats') || '{}');
    if (allChats[chatId]) {
      allChats[chatId] = allChats[chatId].map(message => ({
        ...message,
        read: true
      }));
      localStorage.setItem('chats', JSON.stringify(allChats));
      loadConversations();
    }
  };

  const sendMessage = () => {
    if (!newMessage.trim() || !selectedChat) return;

    const message = {
      id: Date.now().toString(),
      senderId: user?.email,
      senderName: `${user?.firstName} ${user?.lastName}`,
      text: newMessage,
      timestamp: new Date().toISOString()
    };

    let allChats;
    try {
      allChats = JSON.parse(localStorage.getItem('chats') || '{}');
    } catch {
      allChats = {};
    }
    if (!allChats[selectedChat.chatId]) allChats[selectedChat.chatId] = [];
    allChats[selectedChat.chatId].push(message);
    try {
      localStorage.setItem('chats', JSON.stringify(allChats));
    } catch (error) {
      console.error('Erreur sauvegarde:', error);
    }

    setNewMessage('');
    loadConversations();
    
    const updatedChat = { ...selectedChat };
    updatedChat.messages.push(message);
    setSelectedChat(updatedChat);
  };

  const deleteMessage = (messageId) => {
    const allChats = JSON.parse(localStorage.getItem('chats') || '{}');
    if (allChats[selectedChat.chatId]) {
      allChats[selectedChat.chatId] = allChats[selectedChat.chatId].filter(m => m.id !== messageId);
      localStorage.setItem('chats', JSON.stringify(allChats));
      
      const updatedMessages = selectedChat.messages.filter(m => m.id !== messageId);
      setSelectedChat({...selectedChat, messages: updatedMessages});
      loadConversations();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Messages ({conversations.length})
          </h1>
          
          {conversations.length === 0 && (
            <button
              onClick={() => {
                const testChats = {
                  'ceceduonamou1@gmail.com-cisseansouman474@gmail.com': [
                    {
                      id: '1',
                      senderId: 'cisseansouman474@gmail.com',
                      senderName: 'Zoumana Cisse',
                      text: 'Bonjour, je suis intéressé par vos produits',
                      timestamp: new Date().toISOString()
                    },
                    {
                      id: '2',
                      senderId: 'ceceduonamou1@gmail.com',
                      senderName: 'Cécé Duonamou',
                      text: 'Bonjour ! Quel produit vous intéresse ?',
                      timestamp: new Date().toISOString()
                    }
                  ]
                };
                localStorage.setItem('chats', JSON.stringify(testChats));
                window.location.reload();
              }}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Restaurer conversation de test
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-4 border-b">
                <h2 className="font-semibold">Conversations</h2>
              </div>
              <div className="divide-y max-h-96 overflow-y-auto">
                {conversations.length === 0 ? (
                  <div className="p-6 text-center text-gray-500">
                    <p>Aucune conversation</p>
                    <p className="text-sm">Contactez quelqu'un pour commencer</p>
                  </div>
                ) : (
                  conversations.map((conv) => (
                    <div
                      key={conv.chatId}
                      onClick={() => {
                        setSelectedChat(conv);
                        // Marquer la conversation comme lue
                        markChatAsRead(conv.chatId);
                      }}
                      className={`p-4 cursor-pointer hover:bg-gray-50 ${
                        selectedChat?.chatId === conv.chatId ? 'bg-blue-50 border-r-4 border-blue-500' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                          {conv.otherUserEmail?.[0]?.toUpperCase() || 'U'}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">
                            {conv.otherUserEmail}
                          </p>
                          <p className="text-sm text-gray-600 truncate">
                            {conv.lastMessage.text}
                          </p>
                          <p className="text-xs text-gray-400">
                            {new Date(conv.lastMessage.timestamp).toLocaleString('fr-FR')}
                          </p>
                          {conv.unreadCount > 0 && (
                            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                              {conv.unreadCount}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            {selectedChat ? (
              <div className="bg-white rounded-lg shadow-sm border h-96 flex flex-col">
                <div className="p-4 border-b bg-blue-600 text-white">
                  <h3 className="font-semibold">
                    Conversation avec {selectedChat.otherUserEmail}
                  </h3>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {selectedChat.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex group ${
                        message.senderId === user?.email ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div className="relative">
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
                        
                        <button
                          onClick={() => deleteMessage(message.id)}
                          className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                          title="Supprimer ce message"
                        >
                          X
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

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
            ) : (
              <div className="bg-white rounded-lg shadow-sm border h-96 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <div className="text-4xl mb-4">💬</div>
                  <p>Sélectionnez une conversation</p>
                  <p className="text-sm">pour commencer à discuter</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;