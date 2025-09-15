import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { FiShoppingBag, FiX } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import axios from 'axios';

const QuickOrder = ({ product, className = '' }) => {
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { user, token, isAuthenticated } = useSelector(state => state.auth);

  const totalPrice = (product.price * quantity).toLocaleString();

  const handleQuickOrder = async () => {
    if (!isAuthenticated) {
      toast.error('Connectez-vous pour commander');
      return;
    }

    if (user?.id === product.seller?._id) {
      toast.error('Vous ne pouvez pas commander votre propre produit');
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        product: product._id,
        seller: product.seller._id,
        quantity,
        unitPrice: product.price,
        totalPrice: product.price * quantity,
        message: message || `Commande rapide pour ${product.name}`,
        status: 'pending'
      };

      await axios.post(
        `${process.env.REACT_APP_API_URL}/orders`,
        orderData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success('Commande envoyée au vendeur !');
      setShowOrderForm(false);
      setQuantity(1);
      setMessage('');
    } catch (error) {
      console.error('Erreur commande:', error);
      const errorMsg = error.response?.data?.message || 'Erreur lors de la commande';
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setShowOrderForm(!showOrderForm)}
        className={`flex items-center space-x-1 px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 text-sm transition-colors shadow-sm ${className}`}
      >
        <FiShoppingBag size={14} />
        <span>Commande</span>
      </button>

      {showOrderForm && (
        <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Commande rapide</h3>
              <button
                onClick={() => setShowOrderForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <FiX size={20} />
              </button>
            </div>

            <div className="bg-gray-50 rounded-lg p-3 mb-4">
              <div className="flex items-center space-x-3">
                <img 
                  src={product.images?.[0] || '/placeholder.jpg'}
                  alt={product.name}
                  className="w-12 h-12 object-cover rounded"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{product.name}</h4>
                  <p className="text-africa-gold font-semibold">{product.price} FCFA/unité</p>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantité
              </label>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-50"
                >
                  -
                </button>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-16 h-8 border border-gray-300 rounded text-center text-sm"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-50"
                >
                  +
                </button>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message au vendeur (optionnel)
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Précisions sur votre commande..."
                className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-africa-gold"
                rows="3"
              />
            </div>

            <div className="bg-africa-light rounded-lg p-3 mb-4">
              <div className="flex justify-between items-center">
                <span className="font-medium">Total:</span>
                <span className="font-bold text-africa-gold">{totalPrice} FCFA</span>
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => setShowOrderForm(false)}
                className="flex-1 px-3 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50"
              >
                Annuler
              </button>
              <button
                onClick={handleQuickOrder}
                disabled={loading}
                className="flex-1 px-3 py-2 bg-africa-orange text-white rounded hover:bg-orange-600 disabled:opacity-50"
              >
                {loading ? 'Envoi...' : 'Commander'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickOrder;