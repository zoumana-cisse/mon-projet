import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import QuickChat from '../components/chat/QuickChat';
import ChatButton from '../components/chat/ChatButton';
import MessagesPage from './MessagesPage';

const ChatDemoPage = () => {
  const [activeDemo, setActiveDemo] = useState('quickchat');
  const { user, isAuthenticated } = useSelector(state => state.auth);

  // Données de démonstration
  const demoSeller = {
    _id: '60f7b3b3b3b3b3b3b3b3b3b3',
    firstName: 'Marie',
    lastName: 'Diallo',
    email: 'marie.diallo@example.com'
  };

  const demoProduct = {
    _id: '60f7b3b3b3b3b3b3b3b3b3b4',
    name: 'Riz Jasmin Premium',
    price: 850,
    seller: demoSeller
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Démonstration du Chat</h1>
          <p className="text-gray-600 mb-6">Veuillez vous connecter pour tester le système de chat</p>
          <a href="/login" className="px-6 py-3 bg-africa-gold text-white rounded-lg hover:bg-africa-orange">
            Se connecter
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">💬 Démonstration du Chat</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <button
              onClick={() => setActiveDemo('quickchat')}
              className={`p-4 rounded-lg border-2 ${
                activeDemo === 'quickchat' 
                  ? 'border-africa-gold bg-africa-light' 
                  : 'border-gray-200 hover:border-africa-gold'
              }`}
            >
              <h3 className="font-semibold mb-2">Chat Rapide</h3>
              <p className="text-sm text-gray-600">Messages prédéfinis pour démarrer rapidement</p>
            </button>
            
            <button
              onClick={() => setActiveDemo('chatbutton')}
              className={`p-4 rounded-lg border-2 ${
                activeDemo === 'chatbutton' 
                  ? 'border-africa-gold bg-africa-light' 
                  : 'border-gray-200 hover:border-africa-gold'
              }`}
            >
              <h3 className="font-semibold mb-2">Chat Complet</h3>
              <p className="text-sm text-gray-600">Fenêtre de chat complète avec historique</p>
            </button>
            
            <button
              onClick={() => setActiveDemo('messages')}
              className={`p-4 rounded-lg border-2 ${
                activeDemo === 'messages' 
                  ? 'border-africa-gold bg-africa-light' 
                  : 'border-gray-200 hover:border-africa-gold'
              }`}
            >
              <h3 className="font-semibold mb-2">Page Messages</h3>
              <p className="text-sm text-gray-600">Gestion complète des conversations</p>
            </button>
          </div>

          {/* Démonstration active */}
          <div className="border-t pt-6">
            {activeDemo === 'quickchat' && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Chat Rapide</h2>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="flex items-center space-x-4 mb-4">
                    <img 
                      src="/placeholder.jpg" 
                      alt={demoProduct.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div>
                      <h3 className="font-semibold">{demoProduct.name}</h3>
                      <p className="text-gray-600">{demoProduct.price} FCFA</p>
                      <p className="text-sm text-gray-500">Vendeur: {demoSeller.firstName} {demoSeller.lastName}</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-center">
                    <QuickChat 
                      sellerId={demoSeller._id}
                      sellerName={`${demoSeller.firstName} ${demoSeller.lastName}`}
                      productName={demoProduct.name}
                    />
                  </div>
                  
                  <div className="mt-4 text-sm text-gray-600">
                    <p><strong>Comment utiliser :</strong></p>
                    <ol className="list-decimal list-inside mt-2 space-y-1">
                      <li>Cliquez sur "Contacter"</li>
                      <li>Choisissez un message rapide ou écrivez le vôtre</li>
                      <li>Le message sera envoyé automatiquement</li>
                    </ol>
                  </div>
                </div>
              </div>
            )}

            {activeDemo === 'chatbutton' && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Chat Complet</h2>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-12 h-12 bg-africa-gold rounded-full flex items-center justify-center text-white font-semibold">
                      {demoSeller.firstName[0]}{demoSeller.lastName[0]}
                    </div>
                    <div>
                      <h3 className="font-semibold">{demoSeller.firstName} {demoSeller.lastName}</h3>
                      <p className="text-sm text-gray-500">Vendeur certifié</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-center">
                    <ChatButton 
                      sellerId={demoSeller._id}
                      sellerName={`${demoSeller.firstName} ${demoSeller.lastName}`}
                    />
                  </div>
                  
                  <div className="mt-4 text-sm text-gray-600">
                    <p><strong>Comment utiliser :</strong></p>
                    <ol className="list-decimal list-inside mt-2 space-y-1">
                      <li>Cliquez sur "Contacter Marie Diallo"</li>
                      <li>Une fenêtre de chat s'ouvre en bas à droite</li>
                      <li>Tapez votre message et appuyez sur Entrée</li>
                      <li>La conversation est sauvegardée automatiquement</li>
                    </ol>
                  </div>
                </div>
              </div>
            )}

            {activeDemo === 'messages' && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Page Messages Complète</h2>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-gray-600 mb-4">
                    Voici la page complète de gestion des messages. Vous pouvez voir toutes vos conversations 
                    et continuer vos discussions.
                  </p>
                  <a 
                    href="/messages" 
                    className="inline-block px-4 py-2 bg-africa-gold text-white rounded-lg hover:bg-africa-orange"
                  >
                    Aller à la page Messages
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Instructions générales */}
        <div className="bg-blue-50 rounded-lg p-6">
          <h2 className="text-xl font-semibold text-blue-900 mb-4">📋 Instructions Générales</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-blue-800 mb-2">Pour les Acheteurs</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Contactez directement les vendeurs depuis les produits</li>
                <li>• Négociez les prix et conditions</li>
                <li>• Posez des questions sur la qualité</li>
                <li>• Organisez la livraison</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-blue-800 mb-2">Pour les Vendeurs</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Répondez rapidement aux demandes</li>
                <li>• Fournissez des informations détaillées</li>
                <li>• Négociez les conditions de vente</li>
                <li>• Fidélisez vos clients</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatDemoPage;