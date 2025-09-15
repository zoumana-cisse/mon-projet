import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import cinetpayService from '../../services/cinetpayService';

const CinetPayCheckout = ({ orderData, onSuccess, onError }) => {
  const [loading, setLoading] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState('ORANGE_MONEY');
  const [selectedCountry, setSelectedCountry] = useState('CI');
  const [phoneNumber, setPhoneNumber] = useState('');

  const handlePayment = async () => {
    setLoading(true);
    
    try {
      const transactionId = cinetpayService.generateTransactionId();
      
      const paymentData = {
        transactionId,
        amount: orderData.totalAmount,
        description: `Commande ${orderData.orderId} - ${selectedMethod}`,
        customerName: orderData.customer.firstName,
        customerSurname: orderData.customer.lastName,
        customerEmail: orderData.customer.email,
        customerPhone: selectedMethod !== 'PAYPAL' ? phoneNumber : orderData.customer.phone,
        customerAddress: orderData.customer.address,
        customerCity: orderData.customer.city,
        customerCountry: selectedMethod !== 'PAYPAL' ? selectedCountry : 'CI',
        channels: selectedMethod === 'PAYPAL' ? 'PAYPAL' : `${selectedMethod}_${selectedCountry}`
      };

      const result = await cinetpayService.initiatePayment(paymentData);
      
      if (result.success) {
        localStorage.setItem('currentTransaction', JSON.stringify({
          transactionId,
          orderId: orderData.orderId,
          amount: orderData.totalAmount,
          timestamp: new Date().toISOString()
        }));
        
        window.location.href = result.paymentUrl;
      } else {
        throw new Error(result.error);
      }
    } catch (error) {
      toast.error('Erreur lors du paiement: ' + error.message);
      onError && onError(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Paiement sécurisé avec CinetPay
      </h3>
      
      {/* Sélection méthode de paiement */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Choisissez votre méthode de paiement :
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <button
            onClick={() => setSelectedMethod('ORANGE_MONEY')}
            className={`p-4 border-2 rounded-lg text-center transition-colors ${
              selectedMethod === 'ORANGE_MONEY'
                ? 'border-orange-500 bg-orange-50'
                : 'border-gray-200 hover:border-orange-200'
            }`}
          >
            <div className="text-2xl mb-2">🟠</div>
            <div className="font-medium text-sm">Orange Money</div>
          </button>
          
          <button
            onClick={() => setSelectedMethod('MTN_MONEY')}
            className={`p-4 border-2 rounded-lg text-center transition-colors ${
              selectedMethod === 'MTN_MONEY'
                ? 'border-yellow-500 bg-yellow-50'
                : 'border-gray-200 hover:border-yellow-200'
            }`}
          >
            <div className="text-2xl mb-2">🟡</div>
            <div className="font-medium text-sm">MTN Mobile Money</div>
          </button>
          
          <button
            onClick={() => setSelectedMethod('PAYPAL')}
            className={`p-4 border-2 rounded-lg text-center transition-colors ${
              selectedMethod === 'PAYPAL'
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-blue-200'
            }`}
          >
            <div className="text-2xl mb-2">💙</div>
            <div className="font-medium text-sm">PayPal</div>
          </button>
        </div>
      </div>
      
      {/* Sélection pays pour Mobile Money */}
      {selectedMethod !== 'PAYPAL' && (
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Choisissez votre pays :
          </label>
          <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
          >
            <option value="CI">🇨🇮 Côte d'Ivoire (+225)</option>
            <option value="SN">🇸🇳 Sénégal (+221)</option>
            <option value="ML">🇲🇱 Mali (+223)</option>
            <option value="BF">🇧🇫 Burkina Faso (+226)</option>
            <option value="GN">🇬🇳 Guinée (+224)</option>
            <option value="GH">🇬🇭 Ghana (+233)</option>
            <option value="BJ">🇧🇯 Bénin (+229)</option>
            <option value="NE">🇳🇪 Niger (+227)</option>
          </select>
        </div>
      )}
      
      {/* Numéro de téléphone pour Mobile Money */}
      {selectedMethod !== 'PAYPAL' && (
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Numéro de téléphone Mobile Money :
          </label>
          <input
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="XX XX XX XX XX"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
          />
          <p className="text-xs text-gray-600 mt-1">
            Saisissez votre numéro Mobile Money
          </p>
        </div>
      )}

      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <h4 className="font-medium text-gray-900 mb-2">Résumé du paiement</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Méthode :</span>
            <span>{selectedMethod === 'ORANGE_MONEY' ? 'Orange Money' : selectedMethod === 'MTN_MONEY' ? 'MTN Mobile Money' : 'PayPal'}</span>
          </div>
          {selectedMethod !== 'PAYPAL' && (
            <div className="flex justify-between">
              <span>Pays :</span>
              <span>{selectedCountry}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span>Montant :</span>
            <span className="font-medium">{orderData.totalAmount?.toLocaleString()} FCFA</span>
          </div>
          <div className="flex justify-between font-semibold text-base pt-2 border-t">
            <span>Total à payer :</span>
            <span>{orderData.totalAmount?.toLocaleString()} FCFA</span>
          </div>
        </div>
      </div>
      
      <button
        onClick={handlePayment}
        disabled={loading || (selectedMethod !== 'PAYPAL' && !phoneNumber.trim())}
        className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 disabled:opacity-50 transition-colors"
      >
        {loading ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Redirection vers CinetPay...</span>
          </div>
        ) : (
          `Payer ${orderData.totalAmount?.toLocaleString()} FCFA`
        )}
      </button>
      
      <div className="mt-4 text-center">
        <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
          <span>🔒</span>
          <span>Paiement sécurisé par CinetPay</span>
        </div>
      </div>
    </div>
  );
};

export default CinetPayCheckout;