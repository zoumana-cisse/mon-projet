import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { toast } from 'react-hot-toast';
import useSocket from '../../hooks/useSocket';
import notificationService from '../../services/notificationService';

const SimpleOrder = ({ product, onClose }) => {
  console.log('📦 SIMPLE ORDER OUVERT pour produit:', product?.name);
  
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { user, isAuthenticated } = useSelector(state => state.auth);
  const { sendOrderNotification } = useSocket();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('🚀 DÉBUT SOUMISSION COMMANDE');
    
    if (!isAuthenticated) {
      toast.error('Connectez-vous pour commander');
      return;
    }
    
    console.log('✅ UTILISATEUR AUTHENTIFIÉ:', user.email);

    setLoading(true);
    try {
      // Stocker la commande dans localStorage
      const order = {
        id: Date.now().toString(),
        productId: product._id,
        productName: product.name,
        productPrice: product.price,
        quantity,
        totalPrice: product.price * quantity,
        message,
        buyerId: user.email,
        buyerName: `${user.firstName} ${user.lastName}`,
        sellerId: product.seller?.email || 'ceceduonamou1@gmail.com',
        sellerName: product.seller?.firstName || 'Vendeur',
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      const existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
      existingOrders.push(order);
      localStorage.setItem('orders', JSON.stringify(existingOrders));

      // Envoyer notification temps réel au vendeur
      console.log('📤 Envoi notification commande:', {
        order: order.productName,
        vendeur: order.sellerId
      });
      
      sendOrderNotification(order, order.sellerId);
      
      // Créer notification pour le vendeur
      notificationService.notifyNewOrder(order);
      
      // Créer notification de confirmation pour l'acheteur
      notificationService.createNotification('order_status', {
        recipientEmail: order.buyerId,
        title: 'Commande passée avec succès',
        message: `Votre commande pour ${order.productName} a été envoyée au vendeur`,
        order,
        icon: '✅'
      });
      
      toast.success('Commande envoyée au vendeur !');
      onClose();
    } catch (error) {
      toast.error('Erreur lors de la commande');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Commander {product.name}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Quantité</label>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Message au vendeur</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Précisions sur votre commande..."
              className="w-full border rounded px-3 py-2 h-20"
            />
          </div>

          <div className="bg-gray-50 p-3 rounded">
            <div className="flex justify-between">
              <span>Prix unitaire:</span>
              <span>{product.price} FCFA</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>Total:</span>
              <span>{(product.price * quantity).toLocaleString()} FCFA</span>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-gray-300 py-2 rounded hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-orange-500 text-white py-2 rounded hover:bg-orange-600 disabled:opacity-50"
            >
              {loading ? 'Envoi...' : 'Commander'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SimpleOrder;