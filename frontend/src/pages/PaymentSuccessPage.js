import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { FaCheckCircle, FaTimesCircle, FaSpinner } from 'react-icons/fa';
import cinetpayService from '../services/cinetpayService';

const PaymentSuccessPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [paymentStatus, setPaymentStatus] = useState('loading');
  const [transactionData, setTransactionData] = useState(null);

  useEffect(() => {
    verifyPayment();
  }, []);

  const verifyPayment = async () => {
    try {
      // Récupérer les paramètres de retour de CinetPay
      const transactionId = searchParams.get('transaction_id') || 
                           searchParams.get('cpm_trans_id');
      
      if (!transactionId) {
        setPaymentStatus('error');
        return;
      }

      // Vérifier le statut du paiement
      const result = await cinetpayService.checkPaymentStatus(transactionId);
      
      if (result.success && result.status === 'ACCEPTED') {
        setPaymentStatus('success');
        setTransactionData(result.data);
        
        // Récupérer les infos de transaction stockées
        const storedTransaction = JSON.parse(
          localStorage.getItem('currentTransaction') || '{}'
        );
        
        // Marquer la commande comme payée
        if (storedTransaction.orderId) {
          const orders = JSON.parse(localStorage.getItem('orders') || '[]');
          const updatedOrders = orders.map(order => 
            order.id === storedTransaction.orderId 
              ? { ...order, status: 'paid', paymentMethod: 'cinetpay', transactionId }
              : order
          );
          localStorage.setItem('orders', JSON.stringify(updatedOrders));
        }
        
        // Nettoyer le localStorage
        localStorage.removeItem('currentTransaction');
        
        toast.success('Paiement effectué avec succès !');
      } else {
        setPaymentStatus('failed');
        toast.error('Le paiement a échoué');
      }
    } catch (error) {
      console.error('Erreur vérification paiement:', error);
      setPaymentStatus('error');
      toast.error('Erreur lors de la vérification du paiement');
    }
  };

  const renderContent = () => {
    switch (paymentStatus) {
      case 'loading':
        return (
          <div className="text-center">
            <FaSpinner className="w-16 h-16 text-blue-600 mx-auto mb-4 animate-spin" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Vérification du paiement...
            </h1>
            <p className="text-gray-600">
              Veuillez patienter pendant que nous vérifions votre paiement.
            </p>
          </div>
        );

      case 'success':
        return (
          <div className="text-center">
            <FaCheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Paiement réussi !
            </h1>
            <p className="text-gray-600 mb-6">
              Votre commande a été payée avec succès. Vous recevrez un email de confirmation.
            </p>
            
            {transactionData && (
              <div className="bg-green-50 rounded-lg p-4 mb-6 text-left max-w-md mx-auto">
                <h3 className="font-semibold text-green-800 mb-2">Détails de la transaction</h3>
                <div className="space-y-1 text-sm text-green-700">
                  <div>ID Transaction: {transactionData.transaction_id}</div>
                  <div>Montant: {transactionData.amount} FCFA</div>
                  <div>Méthode: {transactionData.payment_method}</div>
                  {transactionData.operator && (
                    <div>Opérateur: {transactionData.operator}</div>
                  )}
                </div>
              </div>
            )}
            
            <div className="space-x-4">
              <button
                onClick={() => navigate('/orders')}
                className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
              >
                Voir mes commandes
              </button>
              <button
                onClick={() => navigate('/products')}
                className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Continuer mes achats
              </button>
            </div>
          </div>
        );

      case 'failed':
        return (
          <div className="text-center">
            <FaTimesCircle className="w-16 h-16 text-red-600 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Paiement échoué
            </h1>
            <p className="text-gray-600 mb-6">
              Votre paiement n'a pas pu être traité. Veuillez réessayer.
            </p>
            
            <div className="space-x-4">
              <button
                onClick={() => navigate('/checkout')}
                className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
              >
                Réessayer le paiement
              </button>
              <button
                onClick={() => navigate('/cart')}
                className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Retour au panier
              </button>
            </div>
          </div>
        );

      case 'error':
      default:
        return (
          <div className="text-center">
            <FaTimesCircle className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Erreur de vérification
            </h1>
            <p className="text-gray-600 mb-6">
              Une erreur s'est produite lors de la vérification de votre paiement.
            </p>
            
            <div className="space-x-4">
              <button
                onClick={() => window.location.reload()}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Réessayer
              </button>
              <button
                onClick={() => navigate('/contact')}
                className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Contacter le support
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-sm p-8">
        {renderContent()}
      </div>
    </div>
  );
};

export default PaymentSuccessPage;