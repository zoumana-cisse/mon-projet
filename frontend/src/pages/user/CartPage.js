import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag, FiArrowLeft } from 'react-icons/fi';
import { removeFromCart, updateQuantity, clearCart } from '../../redux/slices/cartSlice';

const CartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, total, itemCount } = useSelector(state => state.cart);
  const { isAuthenticated } = useSelector(state => state.auth);


  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      dispatch(removeFromCart(itemId));
      toast.success('Produit retiré du panier');
    } else {
      dispatch(updateQuantity({ id: itemId, quantity: newQuantity }));
    }
  };

  const handleRemoveItem = (itemId) => {
    dispatch(removeFromCart(itemId));
    toast.success('Produit retiré du panier');
  };

  const handleClearCart = () => {
    dispatch(clearCart());
    toast.success('Panier vidé');
  };

  const handleCheckoutForSeller = (sellerItems) => {
    if (!isAuthenticated) {
      toast.error('Veuillez vous connecter pour continuer');
      navigate('/login');
      return;
    }
    navigate('/checkout', { state: { items: sellerItems } });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF'
    }).format(price);
  };

  // Group items by seller
  const itemsBySeller = items.reduce((acc, item) => {
    if (!acc[item.seller]) {
      acc[item.seller] = [];
    }
    acc[item.seller].push(item);
    return acc;
  }, {});

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <FiShoppingBag className="mx-auto h-16 w-16 text-gray-400" />
            <h2 className="mt-4 text-2xl font-bold text-gray-900">
              Votre panier est vide
            </h2>
            <p className="mt-2 text-gray-600">
              Ajoutez des produits à votre panier pour commencer vos achats
            </p>
            <div className="mt-6">
              <Link
                to="/products"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
              >
                <FiArrowLeft className="mr-2 h-5 w-5" />
                Continuer les achats
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Mon Panier
              </h1>
              <p className="mt-2 text-gray-600">
                {itemCount} article{itemCount !== 1 ? 's' : ''} dans votre panier
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleClearCart}
                className="px-4 py-2 text-red-600 hover:text-red-700"
              >
                Vider le panier
              </button>
              <Link
                to="/products"
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
              >
                Continuer les achats
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {Object.entries(itemsBySeller).map(([sellerId, sellerItems]) => (
              <div key={sellerId} className="bg-white rounded-lg shadow-sm border mb-6">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Vendeur: {sellerItems[0].sellerName || 'Vendeur'}
                  </h3>
                </div>
                <div className="divide-y divide-gray-200">
                  {sellerItems.map((item) => (
                    <div key={item.id} className="p-6">
                      <div className="flex items-center space-x-4">
                        {/* Product Image */}
                        <div className="flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                        </div>

                        {/* Product Info */}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-lg font-medium text-gray-900">
                            {item.name}
                          </h4>
                          <p className="text-sm text-gray-500">
                            Prix unitaire: {formatPrice(item.price)}
                          </p>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            disabled={isUpdating}
                            className="p-1 rounded-md hover:bg-gray-100 disabled:opacity-50"
                          >
                            <FiMinus className="h-4 w-4" />
                          </button>
                          <span className="w-12 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                            disabled={isUpdating}
                            className="p-1 rounded-md hover:bg-gray-100 disabled:opacity-50"
                          >
                            <FiPlus className="h-4 w-4" />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <p className="text-lg font-semibold text-gray-900">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md"
                        >
                          <FiTrash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-6 border-t border-gray-200 flex justify-end">
                  <button
                    onClick={() => handleCheckoutForSeller(sellerItems)}
                    disabled={!isAuthenticated || sellerItems.length === 0}
                    className="flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <FiShoppingBag className="mr-2 h-5 w-5" />
                    Passer la commande pour ce vendeur ({formatPrice(sellerItems.reduce((acc, item) => acc + item.price * item.quantity, 0))})
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Résumé de la commande
              </h3>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Sous-total</span>
                  <span className="font-medium">{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Frais de livraison</span>
                  <span className="font-medium">À calculer</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {!isAuthenticated && (
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-2">
                      Connectez-vous pour continuer
                    </p>
                    <Link
                      to="/login"
                      className="text-sm text-green-600 hover:text-green-700"
                    >
                      Se connecter
                    </Link>
                  </div>
                )}
              </div>

              {/* Additional Info */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="text-sm font-medium text-gray-900 mb-3">
                  Informations importantes
                </h4>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Les commandes sont traitées par vendeur</li>
                  <li>• Les frais de livraison varient selon la destination</li>
                  <li>• Paiement sécurisé via CinetPay ou PayPal</li>
                  <li>• Livraison sous 3-7 jours ouvrés</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage; 