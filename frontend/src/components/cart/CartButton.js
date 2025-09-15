import React, { useState } from 'react';
import { FiShoppingCart } from 'react-icons/fi';

const CartButton = () => {
  const [itemCount] = useState(0); // Pour l'instant, statique

  return (
    <button
      className="relative p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
      title="Voir le panier"
    >
      <FiShoppingCart className="w-6 h-6" />
      
      {/* Badge de notification */}
      {itemCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
          {itemCount > 99 ? '99+' : itemCount}
        </span>
      )}
    </button>
  );
};

export default CartButton;
