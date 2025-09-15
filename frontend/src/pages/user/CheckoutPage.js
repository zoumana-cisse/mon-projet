import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import cinetpayService from '../../services/cinetpayService';
import orderService from '../../services/orderService';
import { FaMobileAlt, FaCreditCard, FaMoneyBillWave, FaPaypal } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
// Liste des pays d'Afrique de l'Ouest avec indicatif
const westAfricaCountries = [
  { code: 'CI', name: 'Côte d’Ivoire', dial: '+225' },
  { code: 'SN', name: 'Sénégal', dial: '+221' },
  { code: 'ML', name: 'Mali', dial: '+223' },
  { code: 'BF', name: 'Burkina Faso', dial: '+226' },
  { code: 'NE', name: 'Niger', dial: '+227' },
  { code: 'TG', name: 'Togo', dial: '+228' },
  { code: 'BJ', name: 'Bénin', dial: '+229' },
  { code: 'GN', name: 'Guinée', dial: '+224' },
  { code: 'GW', name: 'Guinée-Bissau', dial: '+245' },
  { code: 'LR', name: 'Libéria', dial: '+231' },
  { code: 'SL', name: 'Sierra Leone', dial: '+232' },
  { code: 'GH', name: 'Ghana', dial: '+233' }
];

const paymentOptions = [
  {
    id: 'orange_money',
    name: 'Orange Money',
    icon: <FaMobileAlt className="w-6 h-6 text-orange-500" />,
    description: 'Paiement mobile Orange Money via CinetPay',
    method: 'cinetpay'
  },
  {
    id: 'mtn_mobile_money',
    name: 'MTN Mobile Money',
    icon: <FaMobileAlt className="w-6 h-6 text-yellow-500" />,
    description: 'Paiement mobile MTN via CinetPay',
    method: 'cinetpay'
  },
  {
    id: 'paypal',
    name: 'PayPal',
    icon: <FaPaypal className="w-6 h-6 text-blue-700" />,
    description: 'Paiement international via CinetPay',
    method: 'cinetpay'
  },
  {
    id: 'card',
    name: 'Carte Bancaire (Stripe)',
    icon: <FaCreditCard className="w-6 h-6 text-blue-500" />,
    description: 'Visa, Mastercard, cartes locales',
    method: 'card'
  },
  {
    id: 'cash',
    name: 'Paiement à la livraison',
    icon: <FaMoneyBillWave className="w-6 h-6 text-green-500" />,
    description: 'Payez en espèces lors de la réception',
    method: 'cash'
  }
];

// Page temporaire pour CheckoutPage
export default function CheckoutPage() {
  const cart = useSelector(state => state.cart);
  const [selected, setSelected] = useState('orange_money');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [country, setCountry] = useState(westAfricaCountries[0].code);
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [buyerInfo] = useState(() => {
    const stored = localStorage.getItem('buyerInfo');
    if (stored) {
      const parsed = JSON.parse(stored);
      return {
        firstName: parsed.name?.split(' ')[0] || '',
        lastName: parsed.name?.split(' ').slice(1).join(' ') || '',
        email: parsed.email || '',
        address: parsed.address || '',
        city: parsed.city || '',
        postalCode: '',
        phone: parsed.phone || '',
        country: parsed.isoCode || 'CI'
      };
    }
    return {
      firstName: '',
      lastName: '',
      email: '',
      address: '',
      city: '',
      postalCode: '',
      phone: '',
      country: 'CI'
    };
  });

  const total = cart.items?.reduce((sum, item) => sum + item.price * item.quantity, 0) || 0;

  const handlePayment = async () => {
    setLoading(true);
    setError(null);
    setPhoneError('');
    try {
      // Validation des informations acheteur depuis localStorage
      if (!buyerInfo.firstName || !buyerInfo.lastName || !buyerInfo.email || !buyerInfo.address || !buyerInfo.city) {
        setError('Informations de livraison incomplètes. Veuillez revenir à l\'étape précédente.');
        setLoading(false);
        return;
      }

      // Validation email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(buyerInfo.email)) {
        setError('Adresse email invalide. Veuillez revenir à l\'étape précédente.');
        setLoading(false);
        return;
      }

      // Récupérer l'indicatif du pays sélectionné
      const countryObj = westAfricaCountries.find(c => c.code === country);

      // Validation du numéro de téléphone pour les méthodes mobiles
      if ((selected === 'orange_money' || selected === 'mtn_mobile_money')) {
        if (!buyerInfo.phone || buyerInfo.phone.length < 8) {
          setPhoneError('Numéro de téléphone manquant ou invalide. Veuillez revenir à l\'étape précédente.');
          setLoading(false);
          return;
        }
      }

      // Étape 1: Créer la commande d'abord
      const orderData = {
        items: cart.items.map(item => ({
          product: item._id || item.id,
          quantity: item.quantity,
          price: item.price
        })),
        shippingAddress: {
          firstName: buyerInfo.firstName,
          lastName: buyerInfo.lastName,
          email: buyerInfo.email,
          phone: buyerInfo.phone,
          street: buyerInfo.address,
          city: buyerInfo.city,
          country: buyerInfo.country,
          postalCode: buyerInfo.postalCode || '00000'
        },
        totalAmount: cart.total,
        currency: 'XOF'
      };

      console.log('Création de commande avec données:', orderData);

      const orderResult = await orderService.createOrder(orderData);
      if (!orderResult.success) {
        throw new Error(orderResult.message || 'Erreur lors de la création de la commande');
      }

      const orderId = orderResult.data._id;
      console.log('Commande créée avec ID:', orderId);

      // Étape 2: Initier le paiement avec l'ID de commande
      let paymentData = {
        orderId: orderId,
        paymentMethod: selected,
        phone: (selected === 'orange_money' || selected === 'mtn_mobile_money') && countryObj
          ? countryObj.dial + phone
          : phone,
        country: country
      };

      console.log('Données de paiement envoyées:', paymentData);

      // Appel backend pour initier le paiement
      const result = await cinetpayService.initiatePayment(paymentData);

      if (result.success && result.paymentUrl) {
        toast.success('Redirection vers la page de paiement...');
        window.location.href = result.paymentUrl;
      } else {
        const errorMsg = result.error || 'Erreur lors de l\'initiation du paiement';
        setError(errorMsg);
        toast.error(errorMsg);
        console.error('Erreur paiement:', result);
      }
    } catch (e) {
      const errorMsg = e.message || 'Erreur réseau lors du paiement';
      setError(errorMsg);
      toast.error(errorMsg);
      console.error('Exception paiement:', e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-lg w-full bg-white rounded-lg shadow p-8">
        <h1 className="text-2xl font-bold mb-6 text-gray-900">Paiement de la commande</h1>
        {/* Informations acheteur */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-4">Informations de livraison</h2>
          <div className="bg-gray-50 rounded-lg p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Nom :</span>
              <span className="font-medium">{buyerInfo.firstName} {buyerInfo.lastName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Email :</span>
              <span className="font-medium">{buyerInfo.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Téléphone :</span>
              <span className="font-medium">{buyerInfo.phone ? `+${buyerInfo.country === 'CI' ? '225' : buyerInfo.country === 'SN' ? '221' : '225'}${buyerInfo.phone}` : 'Non spécifié'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Adresse :</span>
              <span className="font-medium">{buyerInfo.address}, {buyerInfo.city}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Pays :</span>
              <span className="font-medium">{buyerInfo.country}</span>
            </div>
          </div>
          <div className="mt-2">
            <button
              onClick={() => window.history.back()}
              className="text-blue-600 hover:text-blue-800 text-sm underline"
            >
              Modifier les informations
            </button>
          </div>
        </div>

        {/* Récapitulatif */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-2">Votre panier</h2>
          <ul className="mb-2">
            {cart.items?.map(item => (
              <li key={item.id} className="flex justify-between text-sm py-1">
                <span>{item.name} x {item.quantity}</span>
                <span>{item.price * item.quantity} FCFA</span>
              </li>
            ))}
          </ul>
          <div className="flex justify-between font-bold text-lg">
            <span>Total :</span>
            <span>{total} FCFA</span>
          </div>
        </div>
        {/* Moyens de paiement en horizontal */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Choisissez votre moyen de paiement</h2>
          <div className="flex gap-4 justify-center">
            {paymentOptions.map(option => (
              <button
                key={option.id}
                onClick={() => setSelected(option.id)}
                className={`flex flex-col items-center p-3 border rounded-xl shadow-sm transition-colors w-32 h-32 focus:outline-none
                  ${selected === option.id ? 'border-blue-600 bg-blue-50 scale-105' : 'border-gray-200 bg-white hover:scale-105'}`}
              >
                {option.icon}
                <div className="mt-2 font-semibold text-sm text-center">{option.name}</div>
                <div className="text-xs text-gray-500 text-center mt-1">{option.description}</div>
              </button>
            ))}
          </div>
        </div>
        {/* Affichage vertical du pays et numéro si Orange ou MTN sélectionné */}
        {(selected === 'orange_money' || selected === 'mtn_mobile_money') && (
          <div className="mb-8 flex flex-col items-center">
            <h2 className="text-lg font-semibold mb-2">Pays et numéro de téléphone</h2>
            <select
              value={country}
              onChange={e => setCountry(e.target.value)}
              className="border rounded-lg px-3 py-2 mb-3 w-full max-w-xs"
            >
              {westAfricaCountries.map(c => (
                <option key={c.code} value={c.code}>{c.name} ({c.dial})</option>
              ))}
            </select>
            <input
              type="tel"
              placeholder="Numéro de téléphone local"
              value={phone}
              onChange={e => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
              className="border rounded-lg px-3 py-2 w-full max-w-xs"
            />
            <div className="text-xs text-gray-400 mt-2 text-center">Entrez votre numéro mobile au format local. L’indicatif du pays sera ajouté automatiquement.</div>
            {phoneError && <div className="text-xs text-red-500 mt-1 text-center">{phoneError}</div>}
          </div>
        )}
        {/* Gestion des erreurs */}
        {error && <div className="mb-4 text-red-600 text-sm">{error}</div>}
        {/* Bouton payer */}
        <button
          onClick={handlePayment}
          disabled={loading}
          className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition-colors"
        >
          {loading ? 'Paiement en cours...' : 'Payer maintenant'}
        </button>
      </div>
    </div>
  );
}
