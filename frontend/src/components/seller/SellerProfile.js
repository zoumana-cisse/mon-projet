import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { toast } from 'react-hot-toast';
import { FaStar, FaMapMarkerAlt, FaCalendar, FaStore, FaPhone, FaEnvelope } from 'react-icons/fa';

const SellerProfile = ({ seller }) => {
  const navigate = useNavigate();
  const { user } = useSelector(state => state.auth);
  
  const sellerData = seller || {
    firstName: 'Cécé',
    lastName: 'Duonamou',
    email: 'ceceduonamou1@gmail.com',
    phone: '+224 62 012 03 78',
    location: 'Conakry, Guinée',
    joinDate: '2023-06-15',
    rating: 4.8,
    totalSales: 156,
    responseTime: '2h',
    description: 'Producteur et exportateur de produits agricoles locaux depuis plus de 10 ans. Spécialisé dans les céréales et légumineuses de qualité premium.'
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-8">
      <div className="flex items-start space-x-6">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
          <FaStore className="w-10 h-10 text-green-600" />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                {sellerData.firstName} {sellerData.lastName}
              </h3>
              <div className="flex items-center space-x-4 mt-2">
                <div className="flex items-center">
                  <div className="flex items-center mr-2">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.round(sellerData.rating) ? 'text-yellow-400' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    {sellerData.rating}
                  </span>
                  <span className="text-sm text-gray-600 ml-1">
                    ({sellerData.totalSales} ventes)
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <button 
                onClick={() => {
                  if (!user) {
                    toast.error('Connectez-vous pour contacter le vendeur');
                    navigate('/login');
                    return;
                  }
                  
                  // Créer une conversation avec le vendeur
                  const chatId = [user.email, sellerData.email].sort().join('-');
                  const chats = JSON.parse(localStorage.getItem('chats') || '{}');
                  
                  if (!chats[chatId]) {
                    chats[chatId] = [{
                      id: Date.now().toString(),
                      senderId: user.email,
                      senderName: `${user.firstName} ${user.lastName}`,
                      text: `Bonjour, je suis intéressé(e) par vos produits.`,
                      timestamp: new Date().toISOString()
                    }];
                    localStorage.setItem('chats', JSON.stringify(chats));
                  }
                  
                  toast.success('Redirection vers la messagerie...');
                  navigate('/messages');
                }}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Contacter
              </button>
              <button 
                onClick={() => {
                  // Rediriger vers les produits du vendeur
                  navigate(`/products?seller=${encodeURIComponent(sellerData.email)}`);
                  toast.success(`Affichage des produits de ${sellerData.firstName}`);
                }}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Voir la boutique
              </button>
            </div>
          </div>
          
          <p className="text-gray-600 mb-4">{sellerData.description}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <FaMapMarkerAlt className="text-gray-400" />
              <span>{sellerData.location}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <FaCalendar className="text-gray-400" />
              <span>Membre depuis {new Date(sellerData.joinDate).toLocaleDateString('fr-FR')}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <FaPhone className="text-gray-400" />
              <span>{sellerData.phone}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <FaEnvelope className="text-gray-400" />
              <span>Répond en {sellerData.responseTime} en moyenne</span>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <h4 className="font-medium text-green-800 mb-2">Garanties vendeur</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-green-700">
              <div>✓ Produits certifiés</div>
              <div>✓ Livraison garantie</div>
              <div>✓ Service client réactif</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerProfile;