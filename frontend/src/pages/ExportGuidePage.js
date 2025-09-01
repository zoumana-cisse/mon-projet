import React from 'react';
import { Link } from 'react-router-dom';
import { FaFileAlt, FaCheckCircle, FaExclamationTriangle, FaDownload, FaGlobe, FaTruck } from 'react-icons/fa';

const ExportGuidePage = () => {
  const steps = [
    {
      number: '01',
      title: 'Préparation des documents',
      description: 'Rassemblez tous les documents nécessaires pour l\'export',
      items: [
        'Certificat d\'origine',
        'Facture commerciale',
        'Liste de colisage',
        'Certificat phytosanitaire',
        'Certificat de qualité'
      ],
      icon: <FaFileAlt className="text-2xl" />
    },
    {
      number: '02',
      title: 'Déclaration en douane',
      description: 'Effectuez la déclaration d\'export auprès des autorités douanières',
      items: [
        'Déclaration d\'export (DAU)',
        'Paiement des droits et taxes',
        'Vérification des documents',
        'Obtention du visa douane'
      ],
      icon: <FaCheckCircle className="text-2xl" />
    },
    {
      number: '03',
      title: 'Contrôle qualité',
      description: 'Vérifiez que vos produits respectent les standards internationaux',
      items: [
        'Contrôle visuel',
        'Tests de laboratoire',
        'Vérification des emballages',
        'Validation des certificats'
      ],
      icon: <FaExclamationTriangle className="text-2xl" />
    },
    {
      number: '04',
      title: 'Logistique et transport',
      description: 'Organisez le transport et la livraison de vos produits',
      items: [
        'Réservation de fret',
        'Préparation des palettes',
        'Assurance transport',
        'Suivi de livraison'
      ],
      icon: <FaTruck className="text-2xl" />
    }
  ];

  const requirements = [
    {
      category: 'Documents obligatoires',
      items: [
        'Certificat d\'origine (CO)',
        'Facture commerciale',
        'Liste de colisage',
        'Certificat phytosanitaire',
        'Certificat de qualité/analyse',
        'Certificat de conformité',
        'Assurance transport'
      ]
    },
    {
      category: 'Certifications requises',
      items: [
        'ISO 22000 (Sécurité alimentaire)',
        'HACCP (Analyse des dangers)',
        'GlobalGAP (Bonnes pratiques agricoles)',
        'Bio/Organic (Agriculture biologique)',
        'Fair Trade (Commerce équitable)',
        'Halal/Kosher (selon marché)'
      ]
    },
    {
      category: 'Exigences techniques',
      items: [
        'Emballages conformes aux normes internationales',
        'Étiquetage en langues requises',
        'Traçabilité complète des produits',
        'Contrôle qualité avant expédition',
        'Respect des températures de conservation',
        'Durée de conservation suffisante'
      ]
    }
  ];

  const tips = [
    {
      title: 'Planifiez à l\'avance',
      description: 'Commencez les démarches au moins 2-3 semaines avant l\'expédition pour éviter les retards.',
      icon: '📅'
    },
    {
      title: 'Vérifiez les réglementations',
      description: 'Chaque pays a ses propres exigences. Consultez les réglementations du pays de destination.',
      icon: '📋'
    },
    {
      title: 'Privilégiez la qualité',
      description: 'La qualité de vos produits est votre meilleur atout pour l\'export. Investissez dans la certification.',
      icon: '⭐'
    },
    {
      title: 'Assurez vos expéditions',
      description: 'L\'assurance transport est obligatoire et vous protège contre les pertes et dommages.',
      icon: '🛡️'
    },
    {
      title: 'Maintenez la traçabilité',
      description: 'Documentez chaque étape de votre chaîne de production pour faciliter les contrôles.',
      icon: '🔍'
    },
    {
      title: 'Formez votre équipe',
      description: 'Assurez-vous que votre équipe connaît les procédures d\'export et les bonnes pratiques.',
      icon: '👥'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Guide d'Export
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Tout ce que vous devez savoir pour exporter vos produits agricoles
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Introduction */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Bienvenue dans le guide d'export
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              L'export de produits agricoles nécessite une préparation minutieuse et le respect 
              de nombreuses réglementations. Ce guide vous accompagne étape par étape pour 
              réussir vos exportations.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#steps"
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Commencer
              </a>
              <a
                href="#downloads"
                className="px-6 py-3 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition-colors"
              >
                Télécharger les documents
              </a>
            </div>
          </div>
        </div>

        {/* Étapes du processus */}
        <section id="steps" className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Les étapes du processus d'export
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Suivez ces étapes pour assurer le succès de vos exportations
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {steps.map((step, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 flex-shrink-0">
                      {step.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <span className="text-2xl font-bold text-green-600">{step.number}</span>
                        <h3 className="text-xl font-semibold text-gray-900">{step.title}</h3>
                      </div>
                      <p className="text-gray-600 mb-4">{step.description}</p>
                      <ul className="space-y-2">
                        {step.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-center space-x-2">
                            <FaCheckCircle className="text-green-500 text-sm" />
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Exigences et réglementations */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Exigences et réglementations
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Respectez ces exigences pour assurer la conformité de vos exportations
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {requirements.map((requirement, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {requirement.category}
                  </h3>
                  <ul className="space-y-3">
                    {requirement.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start space-x-3">
                        <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Conseils et bonnes pratiques */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Conseils et bonnes pratiques
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Suivez ces conseils pour optimiser vos chances de succès
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tips.map((tip, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm p-6">
                  <div className="text-3xl mb-3">{tip.icon}</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {tip.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {tip.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Téléchargements */}
        <section id="downloads" className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Documents utiles
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Téléchargez les modèles et guides nécessaires
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <FaDownload className="text-green-600 text-xl" />
                  <h3 className="text-lg font-semibold text-gray-900">Modèles de documents</h3>
                </div>
                <ul className="space-y-2 mb-4">
                  <li>• Modèle de facture commerciale</li>
                  <li>• Modèle de liste de colisage</li>
                  <li>• Modèle de certificat d'origine</li>
                  <li>• Modèle de déclaration d'export</li>
                </ul>
                <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  Télécharger le pack
                </button>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <FaGlobe className="text-green-600 text-xl" />
                  <h3 className="text-lg font-semibold text-gray-900">Réglementations par pays</h3>
                </div>
                <ul className="space-y-2 mb-4">
                  <li>• Guide UE (Europe)</li>
                  <li>• Guide USA (Amérique du Nord)</li>
                  <li>• Guide Asie (Chine, Japon, etc.)</li>
                  <li>• Guide Afrique (Pays voisins)</li>
                </ul>
                <button className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  Télécharger les guides
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-8 text-center">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Besoin d'aide pour vos exportations ?
            </h2>
            <p className="text-gray-600 mb-6">
              Notre équipe d'experts est là pour vous accompagner dans toutes vos démarches d'export
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Nous contacter
              </Link>
              <Link
                to="/products"
                className="px-6 py-3 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition-colors"
              >
                Voir nos produits
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ExportGuidePage;

