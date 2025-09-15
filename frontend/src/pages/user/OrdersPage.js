import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPackage, FiTruck, FiCheck } from 'react-icons/fi';

const OrdersPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Mes commandes</h1>
        
        <div className="bg-white rounded-lg shadow-sm p-8 text-center">
          <FiCheck className="mx-auto h-16 w-16 text-green-500 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Commande confirmée !
          </h2>
          <p className="text-gray-600 mb-6">
            Votre commande a été passée avec succès. Vous recevrez un email de confirmation.
          </p>
          
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => navigate('/products')}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Continuer les achats
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Mon tableau de bord
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrdersPage;