import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiShare2, FiPhone, FiMail } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import { addToCart } from '../../redux/slices/cartSlice';
import QuickChat from '../chat/QuickChat';
import QuickOrder from '../orders/QuickOrder';

const ProductActions = ({ product, variant = 'card' }) => {
  const [showContactOptions, setShowContactOptions] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const { isAuthenticated } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Validation des propriétés du produit
  if (!product || !product._id || !product.name || typeof product.price !== 'number') {
    return <div className="text-red-500 text-sm">Produit invalide</div>;
  }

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
      quantity,
      seller: product.seller?._id || product.seller,
      sellerName: product.seller?.firstName || 'Vendeur'
    }));

    toast.success('Produit ajouté au panier');
  };

  const handleBuyNow = () => {
    if (!isAuthenticated) {
      toast.error('Connectez-vous pour commander');
      navigate('/login');
      return;
    }

    handleAddToCart();
    navigate('/checkout');
  };

  const handleContact = (method) => {
    if (!isAuthenticated) {
      toast.error('Connectez-vous pour contacter le vendeur');
      navigate('/login');
      return;
    }

    switch (method) {
      case 'phone':
        if (product.seller?.phone) {
          window.open(`tel:${product.seller.phone}`);
        } else {
          toast.error('Numéro de téléphone non disponible');
        }
        break;
      case 'email':
        if (product.seller?.email) {
          window.open(`mailto:${product.seller.email}?subject=Demande d'information - ${product.name}`);
        } else {
          toast.error('Email non disponible');
        }
        break;
      default:
        break;
    }
    setShowContactOptions(false);
  };

  if (variant === 'card') {
    return (
      <div className="space-y-2">
        <button
          onClick={() => navigate(`/products/${product._id}`)}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded font-medium hover:bg-blue-700"
        >
          Voir détails
        </button>
        
        <div className="grid grid-cols-3 gap-1">
          <button
            onClick={handleAddToCart}
            className="bg-green-600 text-white py-1 px-2 rounded text-sm hover:bg-green-700"
          >
            Panier
          </button>
          <button
            onClick={() => navigate(`/products/${product._id}`)}
            className="bg-orange-500 text-white py-1 px-2 rounded text-sm hover:bg-orange-600"
          >
            Commander
          </button>
          <button
            onClick={() => navigate(`/products/${product._id}`)}
            className="bg-purple-600 text-white py-1 px-2 rounded text-sm hover:bg-purple-700"
          >
            Contact
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Prix */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <div className="flex items-baseline space-x-2">
          <span className="text-3xl font-bold text-africa-gold">
            {product.price?.toLocaleString()} FCFA
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-lg text-gray-500 line-through">
              {product.originalPrice.toLocaleString()} FCFA
            </span>
          )}
        </div>
      </div>

      {/* Quantité */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Quantité
        </label>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
          >
            -
          </button>
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-20 h-10 border border-gray-300 rounded-lg text-center"
          />
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
          >
            +
          </button>
        </div>
      </div>

      {/* Actions principales */}
      <div className="space-y-3">
        <QuickOrder product={product} />
        
        <button
          onClick={handleBuyNow}
          className="w-full bg-africa-gold text-white py-3 px-6 rounded-lg font-medium hover:bg-africa-orange transition-colors"
        >
          Commander maintenant
        </button>
        
        <button
          onClick={handleAddToCart}
          className="w-full border-2 border-africa-gold text-africa-gold py-3 px-6 rounded-lg font-medium hover:bg-africa-light transition-colors"
        >
          Ajouter au panier
        </button>
      </div>

      {/* Options de contact */}
      <div className="border-t pt-4">
        <h3 className="font-semibold text-gray-900 mb-3">Contacter le vendeur</h3>
        <div className="grid grid-cols-2 gap-2">
          <QuickChat 
            sellerId={product.seller?._id} 
            sellerName={`${product.seller?.firstName || ''} ${product.seller?.lastName || ''}`.trim() || 'Vendeur'}
            productName={product.name}
          />
          
          <div className="relative">
            <button
              onClick={() => setShowContactOptions(!showContactOptions)}
              className="w-full flex items-center justify-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <FiPhone size={16} />
              <span>Autres</span>
            </button>

            {showContactOptions && (
              <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                <button
                  onClick={() => handleContact('phone')}
                  className="w-full flex items-center space-x-2 px-3 py-2 hover:bg-gray-50 text-left"
                >
                  <FiPhone size={16} />
                  <span>Téléphoner</span>
                </button>
                <button
                  onClick={() => handleContact('email')}
                  className="w-full flex items-center space-x-2 px-3 py-2 hover:bg-gray-50 text-left"
                >
                  <FiMail size={16} />
                  <span>Email</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Actions secondaires */}
      <div className="flex justify-center space-x-4 pt-2">
        <button className="flex items-center space-x-1 text-gray-600 hover:text-red-500">
          <FiHeart size={18} />
          <span>Favoris</span>
        </button>
        <button className="flex items-center space-x-1 text-gray-600 hover:text-blue-500">
          <FiShare2 size={18} />
          <span>Partager</span>
        </button>
      </div>
    </div>
  );
};

export default ProductActions;