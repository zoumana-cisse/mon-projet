import React, { useState } from 'react';
import { FiShoppingCart, FiCheck, FiPlus, FiMinus } from 'react-icons/fi';
import LoadingSpinner from '../common/LoadingSpinner';

const AddToCartButton = ({ product, className = '', showQuantity = false }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = async () => {
    setIsAdding(true);
    try {
      // Simulation d'ajout au panier
      await new Promise(resolve => setTimeout(resolve, 1000));
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    } catch (error) {
      console.error('Erreur lors de l\'ajout au panier:', error);
    } finally {
      setIsAdding(false);
    }
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  if (showQuantity) {
    return (
      <div className={`flex items-center space-x-2 ${className}`}>
        <button
          onClick={() => handleQuantityChange(quantity - 1)}
          disabled={isAdding}
          className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg disabled:opacity-50 transition-colors"
        >
          <FiMinus className="w-4 h-4" />
        </button>
        
        <span className="w-8 text-center font-medium">
          {quantity}
        </span>
        
        <button
          onClick={() => handleQuantityChange(quantity + 1)}
          disabled={isAdding}
          className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg disabled:opacity-50 transition-colors"
        >
          <FiPlus className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleAddToCart}
      disabled={isAdding || !product.isAvailable}
      className={`
        flex items-center justify-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200
        ${isAdding
          ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
          : 'bg-blue-600 text-white hover:bg-blue-700'
        }
        ${!product.isAvailable
          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
          : ''
        }
        ${className}
      `}
    >
      {isAdding ? (
        <LoadingSpinner size="sm" />
      ) : showSuccess ? (
        <>
          <FiCheck className="w-4 h-4" />
          <span>Ajouté !</span>
        </>
      ) : (
        <>
          <FiShoppingCart className="w-4 h-4" />
          <span>
            {!product.isAvailable ? 'Indisponible' : 'Ajouter au panier'}
          </span>
        </>
      )}
    </button>
  );
};

export default AddToCartButton;
