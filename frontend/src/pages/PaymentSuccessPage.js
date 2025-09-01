import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiHome, FiPackage } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

export default function PaymentSuccessPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [orderDetails, setOrderDetails] = useState(null);
  
  const transactionId = searchParams.get('transaction_id');
  const orderId = searchParams.get('order_id');

  useEffect(() => {
    // Simuler la récupération des détails de commande
    if (orderId) {
      setOrderDetails({
        orderNumber: `CMD-${Date.now().toString().slice(-6)}`,
        amount: searchParams.get('amount') || '15000',
        transactionId: transactionId || 'TXN-' + Date.now()
      });
      
      toast.success('Paiement confirmé avec succès !');
    }
  }, [orderId, transactionId]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <FiCheckCircle className="mx-auto h-16 w-16 text-green-500" />
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Paiement Réussi !
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Votre commande a été confirmée et sera traitée sous peu.
          </p>
        </div>

        {orderDetails && (
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Détails de la commande
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Numéro de commande:</span>
                <span className="text-sm font-medium text-gray-900">{orderDetails.orderNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Montant payé:</span>
                <span className="text-sm font-medium text-gray-900">
                  {new Intl.NumberFormat('fr-FR', { 
                    style: 'currency', 
                    currency: 'XOF',
                    minimumFractionDigits: 0 
                  }).format(orderDetails.amount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">ID Transaction:</span>
                <span className="text-sm font-medium text-gray-900">{orderDetails.transactionId}</span>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          <button
            onClick={() => navigate('/orders')}
            className="w-full flex justify-center items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            <FiPackage className="mr-2 h-4 w-4" />
            Voir mes commandes
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="w-full flex justify-center items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            <FiHome className="mr-2 h-4 w-4" />
            Retour à l'accueil
          </button>
        </div>

        <div className="text-center">
          <p className="text-xs text-gray-500">
            Un email de confirmation vous a été envoyé.
          </p>
        </div>
      </div>
    </div>
  );
}
