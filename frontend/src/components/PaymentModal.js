import React, { useState } from 'react';
import { FiCreditCard, FiPhone, FiTruck, FiCheck } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

const PaymentModal = ({ isOpen, onClose, order, onPaymentSuccess }) => {
  const [selectedMethod, setSelectedMethod] = useState('');
  const [paymentDetails, setPaymentDetails] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);

  const paymentMethods = [
    {
      id: 'mobile_money',
      name: 'Mobile Money',
      icon: FiPhone,
      description: 'Orange Money, Free Money, MTN Money',
      fields: [
        { name: 'phoneNumber', label: 'Numéro de téléphone', type: 'tel', placeholder: '+221701234567' },
        { name: 'operator', label: 'Opérateur', type: 'select', options: ['orange_money', 'free_money', 'mtn_money', 'moov_money'] }
      ]
    },
    {
      id: 'bank_transfer',
      name: 'Virement Bancaire',
      icon: FiCreditCard,
      description: 'Transfert vers notre compte bancaire',
      fields: [
        { name: 'bankName', label: 'Nom de la banque', type: 'text', placeholder: 'Ecobank, UBA, BICIS...' },
        { name: 'accountNumber', label: 'Numéro de compte', type: 'text', placeholder: 'Numéro de compte' }
      ]
    },
    {
      id: 'cash_on_delivery',
      name: 'Paiement à la livraison',
      icon: FiTruck,
      description: 'Payez en espèces lors de la réception',
      fields: []
    }
  ];

  const handlePayment = async () => {
    if (!selectedMethod) {
      toast.error('Veuillez sélectionner une méthode de paiement');
      return;
    }

    setIsProcessing(true);
    try {
      // Simulation du processus de paiement
      const response = await fetch('/api/payments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          orderId: order._id,
          paymentMethod: selectedMethod,
          paymentDetails
        })
      });

      const data = await response.json();

      if (data.success) {
        toast.success('Paiement initié avec succès');
        onPaymentSuccess(data.data);
        onClose();
      } else {
        toast.error(data.message || 'Erreur lors du paiement');
      }
    } catch (error) {
      toast.error('Erreur de connexion');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleInputChange = (fieldName, value) => {
    setPaymentDetails(prev => ({
      ...prev,
      [fieldName]: value
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Paiement - {order?.orderNumber}
        </h2>
        
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2">Montant à payer</p>
          <p className="text-2xl font-bold text-green-600">
            {order?.total?.toLocaleString()} XOF
          </p>
        </div>

        <div className="mb-6">
          <p className="text-sm font-medium text-gray-700 mb-3">
            Choisissez votre méthode de paiement
          </p>
          
          <div className="space-y-3">
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              return (
                <label
                  key={method.id}
                  className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
                    selectedMethod === method.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.id}
                    checked={selectedMethod === method.id}
                    onChange={(e) => setSelectedMethod(e.target.value)}
                    className="sr-only"
                  />
                  <Icon className="w-5 h-5 text-gray-600 mr-3" />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{method.name}</p>
                    <p className="text-sm text-gray-500">{method.description}</p>
                  </div>
                  {selectedMethod === method.id && (
                    <FiCheck className="w-5 h-5 text-blue-500" />
                  )}
                </label>
              );
            })}
          </div>
        </div>

        {selectedMethod && (
          <div className="mb-6">
            {paymentMethods
              .find(m => m.id === selectedMethod)
              ?.fields.map((field) => (
                <div key={field.name} className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {field.label}
                  </label>
                  {field.type === 'select' ? (
                    <select
                      value={paymentDetails[field.name] || ''}
                      onChange={(e) => handleInputChange(field.name, e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Sélectionnez...</option>
                      {field.options.map((option) => (
                        <option key={option} value={option}>
                          {option.replace('_', ' ').toUpperCase()}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={field.type}
                      value={paymentDetails[field.name] || ''}
                      onChange={(e) => handleInputChange(field.name, e.target.value)}
                      placeholder={field.placeholder}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  )}
                </div>
              ))}
          </div>
        )}

        <div className="flex space-x-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            disabled={isProcessing}
          >
            Annuler
          </button>
          <button
            onClick={handlePayment}
            disabled={!selectedMethod || isProcessing}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isProcessing ? 'Traitement...' : 'Payer'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;






