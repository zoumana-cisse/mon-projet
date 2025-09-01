import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiXCircle, FiHome, FiShoppingCart, FiRefreshCw } from 'react-icons/fi';

export default function PaymentCancelPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <FiXCircle className="mx-auto h-16 w-16 text-red-500" />
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Paiement Annulé
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Votre paiement a été annulé. Aucun montant n'a été débité.
          </p>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Que souhaitez-vous faire ?
          </h3>
          <div className="space-y-3">
            <button
              onClick={() => navigate('/cart')}
              className="w-full flex justify-center items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              <FiRefreshCw className="mr-2 h-4 w-4" />
              Réessayer le paiement
            </button>
            
            <button
              onClick={() => navigate('/cart')}
              className="w-full flex justify-center items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              <FiShoppingCart className="mr-2 h-4 w-4" />
              Retour au panier
            </button>
            
            <button
              onClick={() => navigate('/')}
              className="w-full flex justify-center items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            >
              <FiHome className="mr-2 h-4 w-4" />
              Retour à l'accueil
            </button>
          </div>
        </div>

        <div className="text-center">
          <p className="text-xs text-gray-500">
            Si vous rencontrez des difficultés, contactez notre support client.
          </p>
        </div>
      </div>
    </div>
  );
}
