import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBook, FaVideo, FaFileAlt, FaQuestionCircle, FaUserGraduate, FaHandshake, FaShoppingCart, FaStore } from 'react-icons/fa';

const HelpCenterPage = () => {
  const [activeTab, setActiveTab] = useState('guides');

  const guides = [
    {
      icon: <FaUserGraduate className="text-2xl" />,
      title: 'Guide du débutant',
      description: 'Tout ce que vous devez savoir pour commencer sur Africa Export Platform',
      link: '/help/beginner-guide',
      category: 'guides'
    },
    {
      icon: <FaStore className="text-2xl" />,
      title: 'Devenir vendeur',
      description: 'Comment créer votre boutique et vendre vos produits',
      link: '/help/become-seller',
      category: 'guides'
    },
    {
      icon: <FaShoppingCart className="text-2xl" />,
      title: 'Acheter en ligne',
      description: 'Guide complet pour effectuer vos premiers achats',
      link: '/help/buying-guide',
      category: 'guides'
    },
    {
      icon: <FaHandshake className="text-2xl" />,
      title: 'Gérer vos commandes',
      description: 'Suivi et gestion de vos commandes en tant que vendeur',
      link: '/help/order-management',
      category: 'guides'
    }
  ];

  const tutorials = [
    {
      icon: <FaVideo className="text-2xl" />,
      title: 'Créer votre premier produit',
      description: 'Vidéo tutoriel pour ajouter vos premiers produits',
      duration: '5 min',
      link: '/help/tutorials/create-product',
      category: 'tutorials'
    },
    {
      icon: <FaVideo className="text-2xl" />,
      title: 'Configurer votre profil vendeur',
      description: 'Optimisez votre profil pour attirer plus d\'acheteurs',
      duration: '8 min',
      link: '/help/tutorials/seller-profile',
      category: 'tutorials'
    },
    {
      icon: <FaVideo className="text-2xl" />,
      title: 'Gérer vos paiements',
      description: 'Configuration et gestion des méthodes de paiement',
      duration: '6 min',
      link: '/help/tutorials/payment-setup',
      category: 'tutorials'
    },
    {
      icon: <FaVideo className="text-2xl" />,
      title: 'Utiliser la messagerie',
      description: 'Communiquer efficacement avec vos clients',
      duration: '4 min',
      link: '/help/tutorials/messaging',
      category: 'tutorials'
    }
  ];

  const resources = [
    {
      icon: <FaFileAlt className="text-2xl" />,
      title: 'Manuel utilisateur',
      description: 'Documentation complète de la plateforme',
      link: '/help/resources/user-manual',
      category: 'resources'
    },
    {
      icon: <FaFileAlt className="text-2xl" />,
      title: 'Guide des certifications',
      description: 'Tout savoir sur les certifications requises',
      link: '/help/resources/certifications',
      category: 'resources'
    },
    {
      icon: <FaFileAlt className="text-2xl" />,
      title: 'Politique de qualité',
      description: 'Nos standards et procédures de contrôle qualité',
      link: '/help/resources/quality-policy',
      category: 'resources'
    },
    {
      icon: <FaFileAlt className="text-2xl" />,
      title: 'Guide logistique',
      description: 'Informations sur l\'emballage et l\'expédition',
      link: '/help/resources/logistics',
      category: 'resources'
    }
  ];

  const getActiveContent = () => {
    switch (activeTab) {
      case 'guides':
        return guides;
      case 'tutorials':
        return tutorials;
      case 'resources':
        return resources;
      default:
        return guides;
    }
  };

  const tabs = [
    { id: 'guides', label: 'Guides', icon: <FaBook /> },
    { id: 'tutorials', label: 'Tutoriels', icon: <FaVideo /> },
    { id: 'resources', label: 'Ressources', icon: <FaFileAlt /> }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Centre d'Aide
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Guides, tutoriels et ressources pour vous accompagner
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Onglets */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="flex flex-wrap justify-center space-x-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-green-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Contenu des onglets */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {getActiveContent().map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 mb-3">
                      {item.description}
                    </p>
                    {item.duration && (
                      <p className="text-sm text-gray-500 mb-3">
                        Durée: {item.duration}
                      </p>
                    )}
                    <Link
                      to={item.link}
                      className="inline-flex items-center text-green-600 hover:text-green-700 font-medium"
                    >
                      Lire plus →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section FAQ rapide */}
        <div className="max-w-4xl mx-auto mt-16">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Questions fréquentes
              </h2>
              <p className="text-gray-600">
                Trouvez rapidement les réponses aux questions les plus courantes
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <FaQuestionCircle className="text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-gray-900">Comment créer un compte ?</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Cliquez sur "Créer un compte" et suivez les étapes d'inscription.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <FaQuestionCircle className="text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-gray-900">Comment vendre mes produits ?</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Créez un compte vendeur et ajoutez vos produits dans votre tableau de bord.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <FaQuestionCircle className="text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-gray-900">Quels sont les frais ?</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Commission de 5-10% sur les ventes, aucun frais d'inscription.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <FaQuestionCircle className="text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-gray-900">Comment sont gérés les paiements ?</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Paiements sécurisés via mobile money, cartes bancaires ou PayPal.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <FaQuestionCircle className="text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-gray-900">Comment suivre ma commande ?</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Suivez vos commandes en temps réel dans votre tableau de bord.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <FaQuestionCircle className="text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-gray-900">Que faire en cas de problème ?</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Contactez notre support client via le chat ou par email.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="text-center mt-8">
              <Link
                to="/faq"
                className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <FaQuestionCircle className="mr-2" />
                Voir toutes les questions
              </Link>
            </div>
          </div>
        </div>

        {/* Section contact */}
        <div className="max-w-4xl mx-auto mt-16">
          <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Besoin d'aide supplémentaire ?
            </h2>
            <p className="text-gray-600 mb-6">
              Notre équipe support est disponible pour vous accompagner
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Nous contacter
              </Link>
              <a
                href="https://wa.me/221771234567"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition-colors"
              >
                Chat WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenterPage;