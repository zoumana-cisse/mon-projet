import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FiShoppingCart, FiUser, FiMapPin, FiCreditCard, FiArrowRight } from 'react-icons/fi';
import { toast } from 'react-hot-toast';
import PaymentModal from '../components/PaymentModal';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cart, user } = useSelector(state => state.cart);
  const [currentStep, setCurrentStep] = useState(1);
  const [shippingAddress, setShippingAddress] = useState({
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    country: user?.address?.country || 'Sénégal',
    postalCode: user?.address?.postalCode || '',
    phone: user?.phone || ''
  });
  const [orderSummary, setOrderSummary] = useState(null);
  const [isCreatingOrder, setIsCreatingOrder] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  useEffect(() => {
    if (cart.length === 0) {
      navigate('/products');
      return;
    }

    // Calculer le résumé de la commande
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.18; // 18% de TVA
    const shipping = subtotal > 50000 ? 0 : 2500; // Frais de port gratuits au-dessus de 50,000 XOF
    const total = subtotal + tax + shipping;

    setOrderSummary({
      subtotal,
      tax,
      shipping,
      total,
      items: cart.map(item => ({
        product: item._id,
        quantity: item.quantity,
        price: item.price,
        totalPrice: item.price * item.quantity
      }))
    });
  }, [cart, navigate]);

  const handleAddressSubmit = async (e) => {
    e.preventDefault();
    
    // Validation des champs requis
    if (!shippingAddress.street || !shippingAddress.city || !shippingAddress.phone) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }

    setCurrentStep(2);
  };

  const createOrder = async () => {
    setIsCreatingOrder(true);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          items: orderSummary.items,
          shippingAddress,
          subtotal: orderSummary.subtotal,
          tax: orderSummary.tax,
          shipping: orderSummary.shipping,
          total: orderSummary.total,
          paymentMethod: 'pending'
        })
      });

      const data = await response.json();

      if (data.success) {
        toast.success('Commande créée avec succès');
        setCurrentStep(3);
        return data.data;
      } else {
        toast.error(data.message || 'Erreur lors de la création de la commande');
      }
    } catch (error) {
      toast.error('Erreur de connexion');
    } finally {
      setIsCreatingOrder(false);
    }
  };

  const handlePaymentSuccess = () => {
    setCurrentStep(4);
    // Vider le panier
    localStorage.removeItem('cart');
  };

  const steps = [
    { id: 1, title: 'Adresse de livraison', icon: FiMapPin },
    { id: 2, title: 'Résumé de la commande', icon: FiShoppingCart },
    { id: 3, title: 'Paiement', icon: FiCreditCard },
    { id: 4, title: 'Confirmation', icon: FiUser }
  ];

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <FiShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Votre panier est vide
          </h2>
          <p className="text-gray-600 mb-4">
            Ajoutez des produits à votre panier pour continuer
          </p>
          <button
            onClick={() => navigate('/products')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Continuer mes achats
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Finaliser la commande
          </h1>
          <p className="text-gray-600">
            Complétez les étapes pour finaliser votre commande
          </p>
        </div>

        {/* Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;
              
              return (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    isCompleted 
                      ? 'bg-green-500 border-green-500 text-white'
                      : isActive 
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-white border-gray-300 text-gray-500'
                  }`}>
                    {isCompleted ? (
                      <span className="text-sm">✓</span>
                    ) : (
                      <Icon className="w-5 h-5" />
                    )}
                  </div>
                  <span className={`ml-2 text-sm font-medium ${
                    isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-500'
                  }`}>
                    {step.title}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-0.5 mx-4 ${
                      isCompleted ? 'bg-green-500' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {currentStep === 1 && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Adresse de livraison
                </h2>
                
                <form onSubmit={handleAddressSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Adresse complète *
                    </label>
                    <input
                      type="text"
                      value={shippingAddress.street}
                      onChange={(e) => setShippingAddress(prev => ({
                        ...prev,
                        street: e.target.value
                      }))}
                      placeholder="123 Avenue Léopold Sédar Senghor"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Ville *
                      </label>
                      <input
                        type="text"
                        value={shippingAddress.city}
                        onChange={(e) => setShippingAddress(prev => ({
                          ...prev,
                          city: e.target.value
                        }))}
                        placeholder="Dakar"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Code postal
                      </label>
                      <input
                        type="text"
                        value={shippingAddress.postalCode}
                        onChange={(e) => setShippingAddress(prev => ({
                          ...prev,
                          postalCode: e.target.value
                        }))}
                        placeholder="10000"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pays
                    </label>
                    <select
                      value={shippingAddress.country}
                      onChange={(e) => setShippingAddress(prev => ({
                        ...prev,
                        country: e.target.value
                      }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Sénégal">Sénégal</option>
                      <option value="Mali">Mali</option>
                      <option value="Côte d'Ivoire">Côte d'Ivoire</option>
                      <option value="Burkina Faso">Burkina Faso</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      value={shippingAddress.phone}
                      onChange={(e) => setShippingAddress(prev => ({
                        ...prev,
                        phone: e.target.value
                      }))}
                      placeholder="+221701234567"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center"
                  >
                    Continuer
                    <FiArrowRight className="w-5 h-5 ml-2" />
                  </button>
                </form>
              </div>
            )}

            {currentStep === 2 && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Résumé de votre commande
                </h2>
                
                <div className="space-y-4 mb-6">
                  {cart.map((item) => (
                    <div key={item._id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                      <img
                        src={item.images?.[0] || '/placeholder-product.jpg'}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-600">
                          Quantité: {item.quantity}
                        </p>
                        <p className="text-sm font-medium text-gray-900">
                          {item.price.toLocaleString()} XOF
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={createOrder}
                  disabled={isCreatingOrder}
                  className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center justify-center"
                >
                  {isCreatingOrder ? 'Création en cours...' : 'Confirmer la commande'}
                  <FiArrowRight className="w-5 h-5 ml-2" />
                </button>
              </div>
            )}

            {currentStep === 3 && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Paiement
                </h2>
                <p className="text-gray-600 mb-6">
                  Votre commande a été créée. Veuillez procéder au paiement.
                </p>
                
                <button
                  onClick={() => setShowPaymentModal(true)}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center"
                >
                  <FiCreditCard className="w-5 h-5 mr-2" />
                  Procéder au paiement
                </button>
              </div>
            )}

            {currentStep === 4 && (
              <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-green-600">✓</span>
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  Commande confirmée !
                </h2>
                <p className="text-gray-600 mb-6">
                  Votre commande a été traitée avec succès. Vous recevrez un email de confirmation.
                </p>
                <button
                  onClick={() => navigate('/orders')}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                >
                  Voir mes commandes
                </button>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Résumé de la commande
              </h3>
              
              {orderSummary && (
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sous-total</span>
                    <span className="font-medium">
                      {orderSummary.subtotal.toLocaleString()} XOF
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">TVA (18%)</span>
                    <span className="font-medium">
                      {orderSummary.tax.toLocaleString()} XOF
                    </span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Frais de port</span>
                    <span className="font-medium">
                      {orderSummary.shipping === 0 ? (
                        <span className="text-green-600">Gratuit</span>
                      ) : (
                        `${orderSummary.shipping.toLocaleString()} XOF`
                      )}
                    </span>
                  </div>
                  
                  <div className="border-t pt-3">
                    <div className="flex justify-between">
                      <span className="text-lg font-semibold">Total</span>
                      <span className="text-lg font-bold text-blue-600">
                        {orderSummary.total.toLocaleString()} XOF
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Payment Modal */}
        {showPaymentModal && (
          <PaymentModal
            isOpen={showPaymentModal}
            onClose={() => setShowPaymentModal(false)}
            order={orderSummary}
            onPaymentSuccess={handlePaymentSuccess}
          />
        )}
      </div>
    </div>
  );
};

export default CheckoutPage;






