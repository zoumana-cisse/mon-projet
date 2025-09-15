import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../redux/slices/cartSlice';
import { toast } from 'react-hot-toast';
import SimpleOrder from '../orders/SimpleOrder';
import ChatRoom from '../chat/ChatRoom';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector(state => state.auth);
  const [showOrder, setShowOrder] = useState(false);
  const [showChat, setShowChat] = useState(false);
  
  if (!product) return null;
  
  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error('Connectez-vous pour ajouter au panier');
      navigate('/login');
      return;
    }
    dispatch(addToCart({
      id: product._id,
      name: product.name,
      price: product.price,
      image: product.images?.[0],
      quantity: 1,
      seller: product.seller
    }));
    toast.success('Produit ajouté au panier');
  };
  
  const handleOrder = () => {
    console.log('🛍️ BOUTON COMMANDER CLIQUÉ pour:', product?.name);
    
    if (!isAuthenticated) {
      toast.error('Connectez-vous pour commander');
      navigate('/login');
      return;
    }
    
    console.log('✅ OUVERTURE MODAL COMMANDE');
    setShowOrder(true);
  };
  
  const handleContact = () => {
    if (!isAuthenticated) {
      toast.error('Connectez-vous pour contacter');
      navigate('/login');
      return;
    }
    setShowChat(true);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow group">
      {/* Image avec overlay au hover */}
      <div className="relative overflow-hidden">
        <img 
          src={product.images?.[0] || 'https://via.placeholder.com/300x200/f3f4f6/9ca3af?text=Produit'} 
          alt={product.name}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        
        {/* Badge prix en overlay */}
        <div className="absolute top-3 right-3">
          <span className="bg-yellow-500 text-white px-2 py-1 rounded-full text-sm font-semibold shadow-lg">
            {product.price?.toLocaleString()} FCFA
          </span>
        </div>
      </div>

      {/* Contenu */}
      <div className="p-4">
        <div>
          <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 text-lg">
            {product.name}
          </h3>
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {product.description}
          </p>
          
          {/* Informations produit */}
          <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
            <span className="flex items-center">
              📍 {product.origin || 'Non spécifié'}
            </span>
            <span className="flex items-center">
              📦 {product.stock} {product.unit}
            </span>
          </div>
        </div>
        
        {/* Boutons fonctionnels */}
        <div style={{marginTop: '15px'}}>
          <button 
            onClick={() => navigate(`/products/${product._id}`)}
            style={{
              width: '100%',
              backgroundColor: '#3B82F6',
              color: 'white',
              padding: '10px',
              borderRadius: '8px',
              border: 'none',
              fontWeight: '600',
              marginBottom: '10px',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#2563EB'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#3B82F6'}
          >
            Voir les détails
          </button>
          
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '5px'}}>
            <button 
              onClick={handleAddToCart}
              style={{
                backgroundColor: '#10B981',
                color: 'white',
                padding: '8px 4px',
                borderRadius: '6px',
                border: 'none',
                fontSize: '12px',
                cursor: 'pointer'
              }}
            >
              Panier
            </button>
            <button 
              onClick={handleOrder}
              style={{
                backgroundColor: '#F59E0B',
                color: 'white',
                padding: '8px 4px',
                borderRadius: '6px',
                border: 'none',
                fontSize: '12px',
                cursor: 'pointer'
              }}
            >
              Commander
            </button>
            <button 
              onClick={handleContact}
              style={{
                backgroundColor: '#8B5CF6',
                color: 'white',
                padding: '8px 4px',
                borderRadius: '6px',
                border: 'none',
                fontSize: '12px',
                cursor: 'pointer',
                fontWeight: '600'
              }}
              title="Contacter le vendeur"
            >
              💬 Contact
            </button>
          </div>
        </div>
      </div>
      
      {/* Modals */}
      {showOrder && (
        <SimpleOrder 
          product={product} 
          onClose={() => setShowOrder(false)} 
        />
      )}
      
      {showChat && (
        <ChatRoom 
          otherUserId={product.seller?.email || 'ceceduonamou1@gmail.com'}
          otherUserName={product.seller?.firstName || 'Vendeur'}
          productName={product.name}
          onClose={() => setShowChat(false)} 
        />
      )}
    </div>
  );
};

export default ProductCard;