import React from 'react';
import { FaCreditCard, FaMobile, FaMoneyBillWave, FaShieldAlt, FaCheckCircle } from 'react-icons/fa';

const PaymentMethodsPage = () => {
  const paymentMethods = [
    {
      id: 'orange_money',
      name: 'Orange Money',
      description: 'Paiement mobile Orange',
      icon: FaMobile,
      color: 'orange',
      features: [
        'Paiement instantané',
        'Disponible 24h/24',
        'Frais réduits',
        'Sécurisé par PIN'
      ],
      countries: ['Guinée', 'Sénégal', 'Mali', 'Burkina Faso', 'Côte d\'Ivoire', 'Bénin', 'Togo'],
      fees: '1-2%'
    },
    {
      id: 'mtn_mobile_money',
      name: 'MTN Mobile Money',
      description: 'Paiement mobile MTN',
      icon: FaMobile,
      color: 'yellow',
      features: [
        'Paiement instantané',
        'Disponible 24h/24',
        'Frais réduits',
        'Sécurisé par PIN'
      ],
      countries: ['Guinée', 'Sénégal', 'Mali', 'Burkina Faso', 'Côte d\'Ivoire', 'Bénin', 'Ghana'],
      fees: '1-2%'
    },
    {
      id: 'wave',
      name: 'Wave',
      description: 'Paiement mobile Wave',
      icon: FaMobile,
      color: 'blue',
      features: [
        'Paiement instantané',
        'Disponible 24h/24',
        'Frais réduits',
        'Sécurisé par PIN'
      ],
      countries: ['Sénégal', 'Côte d\'Ivoire'],
      fees: '1%'
    },
    {
      id: 'cinetpay',
      name: 'CinetPay',
      description: 'Plateforme de paiement unifiée',
      icon: FaCreditCard,
      color: 'purple',
      features: [
        'Multi-opérateurs',
        'Paiement sécurisé',
        'Support international',
        'Intégration facile'
      ],
      countries: ['Afrique de l\'Ouest'],
      fees: '2-3%'
    },
    {
      id: 'card',
      name: 'Carte Bancaire',
      description: 'Visa, Mastercard, cartes locales',
      icon: FaCreditCard,
      color: 'blue',
      features: [
        'Accepté internationalement',
        'Protection acheteur',
        'Paiement sécurisé 3D Secure',
        'Remboursement possible'
      ],
      countries: ['Tous pays'],
      fees: '2-4%'
    },
    {
      id: 'bank_transfer',
      name: 'Virement Bancaire',
      description: 'Transfert bancaire sécurisé',
      icon: FaMoneyBillWave,
      color: 'green',
      features: [
        'Sécurisé et fiable',
        'Idéal pour gros montants',
        'Suivi possible',
        'Frais bancaires'
      ],
      countries: ['Tous pays'],
      fees: 'Selon banque'
    },
    {
      id: 'cash',
      name: 'Paiement à la Livraison',
      description: 'Payez en espèces lors de la réception',
      icon: FaMoneyBillWave,
      color: 'green',
      features: [
        'Aucun frais supplémentaire',
        'Vérification avant paiement',
        'Idéal pour les nouveaux clients',
        'Disponible en zone urbaine'
      ],
      countries: ['Zones de livraison uniquement'],
      fees: 'Gratuit'
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      orange: {
        bg: 'bg-orange-50',
        border: 'border-orange-200',
        text: 'text-orange-600',
        button: 'bg-orange-600 hover:bg-orange-700'
      },
      yellow: {
        bg: 'bg-yellow-50',
        border: 'border-yellow-200',
        text: 'text-yellow-600',
        button: 'bg-yellow-600 hover:bg-yellow-700'
      },
      blue: {
        bg: 'bg-blue-50',
        border: 'border-blue-200',
        text: 'text-blue-600',
        button: 'bg-blue-600 hover:bg-blue-700'
      },
      purple: {
        bg: 'bg-purple-50',
        border: 'border-purple-200',
        text: 'text-purple-600',
        button: 'bg-purple-600 hover:bg-purple-700'
      },
      green: {
        bg: 'bg-green-50',
        border: 'border-green-200',
        text: 'text-green-600',
        button: 'bg-green-600 hover:bg-green-700'
      }
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Moyens de Paiement
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choisissez parmi nos options de paiement sécurisées, adaptées à l'Afrique de l'Ouest
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Méthodes de paiement */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {paymentMethods.map((method) => {
            const IconComponent = method.icon;
            const colors = getColorClasses(method.color);
            
            return (
              <div
                key={method.id}
                className={`${colors.bg} ${colors.border} border-2 rounded-xl p-8 hover:shadow-lg transition-shadow`}
              >
                <div className="text-center mb-6">
                  <div className={`w-16 h-16 ${colors.button} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {method.name}
                  </h3>
                  <p className="text-gray-600">
                    {method.description}
                  </p>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Avantages :</h4>
                    <ul className="space-y-1">
                      {method.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm text-gray-700">
                          <FaCheckCircle className={`w-4 h-4 ${colors.text} mr-2`} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Disponibilité :</h4>
                    <p className="text-sm text-gray-600">
                      {Array.isArray(method.countries) ? method.countries.join(', ') : method.countries}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Frais :</h4>
                    <p className="text-sm text-gray-600">{method.fees}</p>
                  </div>
                </div>

                <button className={`w-full ${colors.button} text-white py-3 px-6 rounded-lg font-medium transition-colors`}>
                  Choisir cette méthode
                </button>
              </div>
            );
          })}
        </div>

        {/* Sécurité */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-12">
          <div className="text-center mb-8">
            <FaShieldAlt className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Sécurité Garantie
            </h2>
            <p className="text-lg text-gray-600">
              Tous vos paiements sont protégés par des technologies de sécurité avancées
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaShieldAlt className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Chiffrement SSL
              </h3>
              <p className="text-gray-600">
                Toutes les données sont chiffrées avec la technologie SSL 256-bit
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaCheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Conformité PCI DSS
              </h3>
              <p className="text-gray-600">
                Respect des standards internationaux de sécurité des paiements
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaMobile className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Authentification 2FA
              </h3>
              <p className="text-gray-600">
                Double authentification pour une sécurité renforcée
              </p>
            </div>
          </div>
        </div>

        {/* FAQ Paiements */}
        <div className="bg-white rounded-xl shadow-sm p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Questions Fréquentes
          </h2>

          <div className="space-y-6">
            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Quels sont les délais de traitement des paiements ?
              </h3>
              <p className="text-gray-600">
                Les paiements mobiles sont instantanés. Les paiements par carte bancaire prennent 1-3 jours ouvrés pour être confirmés.
              </p>
            </div>

            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Puis-je annuler un paiement ?
              </h3>
              <p className="text-gray-600">
                Vous pouvez annuler une commande avant expédition. Les remboursements sont traités sous 5-7 jours ouvrés selon la méthode de paiement.
              </p>
            </div>

            <div className="border-b border-gray-200 pb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Y a-t-il des limites de paiement ?
              </h3>
              <p className="text-gray-600">
                Les limites dépendent de votre opérateur mobile ou banque. Contactez-nous pour les transactions importantes.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Que faire en cas de problème de paiement ?
              </h3>
              <p className="text-gray-600">
                Contactez notre support client 24h/24 au +224 62 012 03 78 ou par email à support@africa-export.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethodsPage;