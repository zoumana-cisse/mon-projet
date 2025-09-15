import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import cinetpayService from '../../services/cinetpayService';

const MobileMoneyPayment = ({ orderData, onSuccess, onError }) => {
  const [loading, setLoading] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedOperator, setSelectedOperator] = useState('ORANGE_MONEY');
  const [selectedCountry, setSelectedCountry] = useState('CI');
  const [paymentStep, setPaymentStep] = useState('form'); // form, processing, waiting

  const countries = {
    'CI': { name: 'Côte d\'Ivoire', flag: '🇨🇮', code: '+225' },
    'SN': { name: 'Sénégal', flag: '🇸🇳', code: '+221' },
    'ML': { name: 'Mali', flag: '🇲🇱', code: '+223' },
    'BF': { name: 'Burkina Faso', flag: '🇧🇫', code: '+226' },
    'GN': { name: 'Guinée', flag: '🇬🇳', code: '+224' },
    'GH': { name: 'Ghana', flag: '🇬🇭', code: '+233' },
    'BJ': { name: 'Bénin', flag: '🇧🇯', code: '+229' },
    'NE': { name: 'Niger', flag: '🇳🇪', code: '+227' }
  };
  
  const operators = [
    {
      id: 'ORANGE_MONEY',
      name: 'Orange Money',
      icon: '🟠',
      color: 'orange'
    },
    {
      id: 'MTN_MONEY',
      name: 'MTN Mobile Money',
      icon: '🟡',
      color: 'yellow'
    },
    {
      id: 'PAYPAL',
      name: 'PayPal',
      icon: '💙',
      color: 'blue'
    }
  ];
  
  const getPhonePrefix = () => {
    const prefixes = {
      'CI': { 'ORANGE_MONEY': ['07', '08', '09'], 'MTN_MONEY': ['05', '06'] },
      'SN': { 'ORANGE_MONEY': ['77', '78'], 'MTN_MONEY': ['70', '76'] },
      'ML': { 'ORANGE_MONEY': ['70', '71', '72'], 'MTN_MONEY': ['65', '66'] },
      'BF': { 'ORANGE_MONEY': ['70', '71'], 'MTN_MONEY': ['60', '61'] },
      'GN': { 'ORANGE_MONEY': ['62', '65'], 'MTN_MONEY': ['63', '64'] },
      'GH': { 'ORANGE_MONEY': ['26', '27'], 'MTN_MONEY': ['24', '54', '55'] },
      'BJ': { 'ORANGE_MONEY': ['90', '91'], 'MTN_MONEY': ['96', '97'] },
      'NE': { 'ORANGE_MONEY': ['96', '97'], 'MTN_MONEY': ['93', '94'] }
    };
    return prefixes[selectedCountry]?.[selectedOperator] || [];
  };

  const handlePayment = async () => {
    if (!phoneNumber.trim()) {
      toast.error('Veuillez saisir votre numéro de téléphone');
      return;
    }

    setLoading(true);
    setPaymentStep('processing');

    try {
      const transactionId = cinetpayService.generateTransactionId();
      
      const paymentData = {
        transactionId,
        amount: orderData.totalAmount,
        description: `Commande ${orderData.orderId} - Mobile Money`,
        customerName: orderData.customer.firstName,
        customerSurname: orderData.customer.lastName,
        customerEmail: orderData.customer.email,
        customerPhone: phoneNumber,
        customerAddress: orderData.customer.address,
        customerCity: orderData.customer.city,
        customerCountry: selectedCountry,
        channels: selectedOperator === 'PAYPAL' ? 'PAYPAL' : `${selectedOperator}_${selectedCountry}`,
        payment_method: selectedOperator === 'PAYPAL' ? 'PAYPAL' : 'MOBILE_MONEY',
        operator: selectedOperator === 'PAYPAL' ? 'PAYPAL' : `${selectedOperator}_${selectedCountry}`
      };

      const result = await cinetpayService.initiatePayment(paymentData);
      
      if (result.success) {
        // Sauvegarder les infos de transaction
        localStorage.setItem('currentTransaction', JSON.stringify({
          transactionId,
          orderId: orderData.orderId,
          amount: orderData.totalAmount,
          phoneNumber,
          operator: selectedOperator,
          timestamp: new Date().toISOString()
        }));
        
        setPaymentStep('waiting');
        
        // Démarrer la vérification du statut
        checkPaymentStatus(transactionId);
        
        toast.success('Demande de paiement envoyée ! Vérifiez votre téléphone.');
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      console.error('Erreur paiement Mobile Money:', error);
      toast.error('Erreur: ' + error.message);
      setPaymentStep('form');
      onError && onError(error);
    } finally {
      setLoading(false);
    }
  };

  const checkPaymentStatus = async (transactionId, attempts = 0) => {
    if (attempts >= 30) { // 5 minutes max (30 * 10s)
      toast.error('Délai d\'attente dépassé. Vérifiez votre transaction.');
      setPaymentStep('form');
      return;
    }

    try {
      const result = await cinetpayService.checkPaymentStatus(transactionId);
      
      if (result.success && result.status === 'ACCEPTED') {
        toast.success('Paiement réussi !');
        onSuccess && onSuccess(result);
      } else if (result.status === 'REFUSED' || result.status === 'CANCELLED') {
        toast.error('Paiement refusé ou annulé');
        setPaymentStep('form');
      } else {
        // Continuer à vérifier
        setTimeout(() => {
          checkPaymentStatus(transactionId, attempts + 1);
        }, 10000); // Vérifier toutes les 10 secondes
      }
    } catch (error) {
      console.error('Erreur vérification:', error);
      setTimeout(() => {
        checkPaymentStatus(transactionId, attempts + 1);
      }, 10000);
    }
  };

  if (paymentStep === 'waiting') {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6 text-center">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <div className="w-8 h-8 border-4 border-orange-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          En attente de confirmation
        </h3>
        <p className="text-gray-600 mb-4">
          Une demande de paiement a été envoyée à votre numéro :
        </p>
        {selectedOperator !== 'PAYPAL' && (
          <p className="text-lg font-bold text-orange-600 mb-4">
            {countries[selectedCountry]?.code} {phoneNumber}
          </p>
        )}
        <div className="bg-orange-50 rounded-lg p-4 mb-4">
          <p className="text-sm text-orange-800">
            📱 Vérifiez votre téléphone et suivez les instructions pour valider le paiement avec votre code PIN Mobile Money.
          </p>
        </div>
        <button
          onClick={() => setPaymentStep('form')}
          className="text-gray-600 hover:text-gray-800 text-sm"
        >
          Annuler et recommencer
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Paiement Mobile Money
      </h3>
      
      {/* Sélection opérateur */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Choisissez votre méthode de paiement :
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {operators.map((operator) => {
            const colorClasses = {
              orange: selectedOperator === operator.id ? 'border-orange-500 bg-orange-50' : 'border-gray-200 hover:border-orange-200',
              yellow: selectedOperator === operator.id ? 'border-yellow-500 bg-yellow-50' : 'border-gray-200 hover:border-yellow-200',
              blue: selectedOperator === operator.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-blue-200'
            };
            
            return (
              <button
                key={operator.id}
                onClick={() => setSelectedOperator(operator.id)}
                className={`p-4 border-2 rounded-lg text-center transition-colors ${colorClasses[operator.color]}`}
              >
                <div className="text-2xl mb-2">{operator.icon}</div>
                <div className="font-medium text-sm">{operator.name}</div>
              </button>
            );
          })}
        </div>
      </div>
      
      {/* Sélection pays (seulement pour Mobile Money) */}
      {selectedOperator !== 'PAYPAL' && (
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Choisissez votre pays :
          </label>
          <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
          >
            {Object.entries(countries).map(([code, country]) => (
              <option key={code} value={code}>
                {country.flag} {country.name} ({country.code})
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Numéro de téléphone (seulement pour Mobile Money) */}
      {selectedOperator !== 'PAYPAL' && (
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Numéro de téléphone Mobile Money :
          </label>
          <div className="flex">
            <div className="flex items-center px-3 bg-gray-50 border border-r-0 border-gray-300 rounded-l-lg">
              <span className="text-sm font-medium text-gray-600">
                {countries[selectedCountry]?.flag} {countries[selectedCountry]?.code}
              </span>
            </div>
            <input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder={`${getPhonePrefix()[0] || 'XX'} XX XX XX XX`}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            />
          </div>
          <p className="text-xs text-gray-600 mt-1">
            Préfixes acceptés: {getPhonePrefix().join(', ') || 'Tous'}
          </p>
        </div>
      )}

      {/* Résumé */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <h4 className="font-medium text-gray-900 mb-2">Résumé du paiement</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Montant :</span>
            <span className="font-medium">{orderData.totalAmount?.toLocaleString()} FCFA</span>
          </div>
          <div className="flex justify-between">
            <span>Méthode :</span>
            <span>{operators.find(op => op.id === selectedOperator)?.name}</span>
          </div>
          {selectedOperator !== 'PAYPAL' && (
            <div className="flex justify-between">
              <span>Pays :</span>
              <span>{countries[selectedCountry]?.flag} {countries[selectedCountry]?.name}</span>
            </div>
          )}
          <div className="flex justify-between font-semibold text-base pt-2 border-t">
            <span>Total à payer :</span>
            <span>{orderData.totalAmount?.toLocaleString()} FCFA</span>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-blue-50 rounded-lg p-4 mb-6">
        <h4 className="font-medium text-blue-900 mb-2">Comment ça marche :</h4>
        <ol className="text-sm text-blue-800 space-y-1">
          <li>1. Cliquez sur "Payer maintenant"</li>
          <li>2. Vous recevrez une notification sur votre téléphone</li>
          <li>3. Suivez les instructions et saisissez votre code PIN</li>
          <li>4. Confirmez le paiement</li>
        </ol>
      </div>

      {/* Bouton de paiement */}
      <button
        onClick={handlePayment}
        disabled={loading || (selectedOperator !== 'PAYPAL' && !phoneNumber.trim())}
        className="w-full bg-orange-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {loading ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Envoi en cours...</span>
          </div>
        ) : (
          `Payer ${orderData.totalAmount?.toLocaleString()} FCFA`
        )}
      </button>

      {/* Sécurité */}
      <div className="mt-4 text-center">
        <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
          <span>🔒</span>
          <span>Paiement sécurisé par CinetPay</span>
        </div>
      </div>
    </div>
  );
};

export default MobileMoneyPayment;