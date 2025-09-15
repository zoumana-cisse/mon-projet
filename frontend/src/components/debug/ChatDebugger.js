import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';

const ChatDebugger = () => {
  const [debugInfo, setDebugInfo] = useState({});
  const { user } = useSelector(state => state.auth);

  useEffect(() => {
    const analyzeChat = () => {
      const allChats = JSON.parse(localStorage.getItem('chats') || '{}');
      const allOrders = JSON.parse(localStorage.getItem('orders') || '[]');

      const info = {
        currentUser: {
          email: user?.email,
          role: user?.role,
          firstName: user?.firstName
        },
        chats: {
          total: Object.keys(allChats).length,
          chatIds: Object.keys(allChats),
          details: allChats
        },
        orders: {
          total: allOrders.length,
          details: allOrders
        },
        analysis: {
          chatsWithCurrentUser: [],
          messagesForCurrentUser: []
        }
      };

      // Analyser les chats pour l'utilisateur actuel
      Object.keys(allChats).forEach(chatId => {
        if (chatId.includes(user?.email)) {
          info.analysis.chatsWithCurrentUser.push({
            chatId,
            messageCount: allChats[chatId].length,
            messages: allChats[chatId]
          });
        }
      });

      setDebugInfo(info);
    };

    analyzeChat();
  }, [user]);

  const createTestData = () => {
    const testChats = {
      'ceceduonamou1@gmail.com-cisseansouman474@gmail.com': [
        {
          id: '1',
          senderId: 'cisseansouman474@gmail.com',
          senderName: 'Zoumana Cisse',
          text: 'Bonjour, je suis intéressé par vos produits',
          timestamp: new Date().toISOString()
        }
      ]
    };

    localStorage.setItem('chats', JSON.stringify(testChats));
    alert('Données de test créées !');
    window.location.reload();
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 bg-white border-2 border-red-500 rounded-lg p-4 max-w-sm shadow-lg">
      <h3 className="font-bold text-red-600 mb-2">🔍 Debug Chat</h3>
      
      <div className="space-y-2 text-xs">
        <div>
          <strong>Utilisateur:</strong> {debugInfo.currentUser?.email}
        </div>
        <div>
          <strong>Rôle:</strong> {debugInfo.currentUser?.role}
        </div>
        <div>
          <strong>Chats total:</strong> {debugInfo.chats?.total || 0}
        </div>
        <div>
          <strong>Mes chats:</strong> {debugInfo.analysis?.chatsWithCurrentUser?.length || 0}
        </div>
        <div>
          <strong>Chat IDs:</strong> {debugInfo.chats?.chatIds?.join(', ') || 'Aucun'}
        </div>
        
        <button 
          onClick={createTestData}
          className="w-full bg-green-500 text-white py-1 px-2 rounded text-xs mt-2"
        >
          Créer test
        </button>
        
        {debugInfo.chats?.details && (
          <div className="bg-gray-100 p-2 rounded max-h-32 overflow-y-auto mt-2">
            <pre className="text-xs">{JSON.stringify(debugInfo.chats.details, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatDebugger;