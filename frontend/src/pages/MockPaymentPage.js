import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const MockPaymentPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [countdown, setCountdown] = useState(5);
  
  const transactionId = searchParams.get('transaction_id');
  const amount = searchParams.get('amount');
  const method = searchParams.get('method');

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          // Simuler un paiement réussi
          handlePaymentSuccess();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handlePaymentSuccess = () => {
    toast.success('🎭 Paiement simulé avec succès !');
    navigate(`/payment/success?transaction_id=${transactionId}&status=success`);
  };

  const handlePaymentCancel = () => {
    toast.error('Paiement annulé');
    navigate('/checkout');
  };

  const getMethodIcon = () => {
    if (method?.includes('ORANGE')) return '🟠';
    if (method?.includes('MTN')) return '🟡';
    if (method?.includes('PAYPAL')) return '💙';
    return '💳';
  };

  const getMethodName = () => {
    if (method?.includes('ORANGE')) return 'Orange Money';
    if (method?.includes('MTN')) return 'MTN Mobile Money';
    if (method?.includes('PAYPAL')) return 'PayPal';
    return 'Carte bancaire';
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-sm p-8 text-center">
        <div className="mb-6">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">{getMethodIcon()}</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            🎭 Simulation CinetPay
          </h1>
          <p className="text-gray-600">
            Interface de paiement simulée
          </p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-gray-900 mb-3">Détails du paiement</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Méthode :</span>
              <span className="font-medium">{getMethodName()}</span>
            </div>
            <div className="flex justify-between">
              <span>Montant :</span>
              <span className="font-medium">{parseInt(amount).toLocaleString()} FCFA</span>
            </div>
            <div className="flex justify-between">
              <span>Transaction :</span>
              <span className="font-medium text-xs">{transactionId}</span>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="text-4xl font-bold text-blue-600 mb-2">{countdown}</div>
          <p className="text-gray-600">
            Paiement automatique dans {countdown} seconde{countdown > 1 ? 's' : ''}
          </p>
        </div>

        <div className="space-y-3">
          <button
            onClick={handlePaymentSuccess}
            className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            ✅ Simuler paiement réussi
          </button>
          
          <button
            onClick={handlePaymentCancel}
            className="w-full border border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          >
            ❌ Annuler le paiement
          </button>
        </div>

        <div className="mt-6 p-3 bg-yellow-50 rounded-lg">
          <p className="text-xs text-yellow-800">
            ⚠️ Ceci est une simulation. Activez votre compte CinetPay pour les vrais paiements.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MockPaymentPage;