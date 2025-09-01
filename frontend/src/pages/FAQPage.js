import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp, FaSearch } from 'react-icons/fa';

const FAQPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openItems, setOpenItems] = useState(new Set());

  const toggleItem = (index) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  const faqData = [
    {
      category: 'Général',
      questions: [
        {
          question: "Qu'est-ce qu'Africa Export Platform ?",
          answer: "Africa Export Platform est une marketplace en ligne spécialisée dans l'export des produits agricoles d'Afrique de l'Ouest. Nous connectons les producteurs locaux aux acheteurs internationaux pour faciliter le commerce international."
        },
        {
          question: "Quels types de produits proposez-vous ?",
          answer: "Nous proposons une large gamme de produits agricoles : céréales (riz, mil, sorgho, maïs, fonio), légumineuses (haricot, arachide, sésame), fruits tropicaux (mangue, banane, ananas), épices et condiments, produits transformés et artisanat."
        },
        {
          question: "Dans quels pays opérez-vous ?",
          answer: "Nous opérons principalement en Afrique de l'Ouest (Sénégal, Mali, Burkina Faso, Côte d'Ivoire, Ghana, etc.) et nous exportons vers l'Europe, l'Amérique du Nord, l'Asie et d'autres régions du monde."
        }
      ]
    },
    {
      category: 'Inscription et Compte',
      questions: [
        {
          question: "Comment créer un compte ?",
          answer: "Cliquez sur 'Créer un compte' en haut à droite de la page. Remplissez le formulaire avec vos informations personnelles et choisissez votre type de compte (acheteur ou vendeur). Vérifiez votre email pour activer votre compte."
        },
        {
          question: "Quelle est la différence entre un compte acheteur et vendeur ?",
          answer: "Un compte acheteur vous permet d'acheter des produits et de gérer vos commandes. Un compte vendeur vous permet de vendre vos produits, gérer votre catalogue et suivre vos ventes."
        },
        {
          question: "Comment modifier mes informations personnelles ?",
          answer: "Connectez-vous à votre compte, allez dans 'Mon Profil' et cliquez sur 'Modifier'. Vous pouvez alors mettre à jour vos informations personnelles, adresse et préférences."
        }
      ]
    },
    {
      category: 'Achat et Commandes',
      questions: [
        {
          question: "Comment acheter un produit ?",
          answer: "Parcourez notre catalogue, sélectionnez les produits souhaités, ajoutez-les à votre panier, puis procédez au paiement. Vous pouvez payer par carte bancaire, mobile money (Orange Money, MTN) ou PayPal."
        },
        {
          question: "Quels sont les modes de paiement acceptés ?",
          answer: "Nous acceptons les cartes bancaires (Visa, Mastercard), les paiements mobiles (Orange Money, MTN Mobile Money, Wave), PayPal et les transferts bancaires pour les gros volumes."
        },
        {
          question: "Combien de temps dure la livraison ?",
          answer: "Les délais de livraison varient selon la destination : 2-5 jours pour l'Afrique de l'Ouest, 7-15 jours pour l'Europe, 10-20 jours pour l'Amérique du Nord et l'Asie."
        },
        {
          question: "Comment suivre ma commande ?",
          answer: "Connectez-vous à votre compte, allez dans 'Mes Commandes' et cliquez sur la commande concernée. Vous verrez le statut en temps réel et recevrez des notifications par email."
        }
      ]
    },
    {
      category: 'Vente et Produits',
      questions: [
        {
          question: "Comment vendre mes produits ?",
          answer: "Créez un compte vendeur, complétez votre profil d'entreprise, ajoutez vos produits avec photos et descriptions détaillées. Nos équipes valideront vos produits avant publication."
        },
        {
          question: "Quelles sont les commissions ?",
          answer: "Nous prélevons une commission de 5-10% sur chaque vente selon le volume et le type de produit. Aucun frais d'inscription ou de mise en ligne n'est facturé."
        },
        {
          question: "Comment sont gérés les stocks ?",
          answer: "Vous devez maintenir vos stocks à jour dans votre tableau de bord vendeur. Les commandes sont automatiquement bloquées si le stock est insuffisant."
        }
      ]
    },
    {
      category: 'Qualité et Certifications',
      questions: [
        {
          question: "Comment garantissez-vous la qualité des produits ?",
          answer: "Tous nos vendeurs sont vérifiés et leurs produits sont contrôlés selon nos standards de qualité. Nous exigeons des certificats de qualité et effectuons des audits réguliers."
        },
        {
          question: "Quels certificats acceptez-vous ?",
          answer: "Nous acceptons les certificats Bio, Fair Trade, ISO 22000, HACCP, GlobalGAP et les certifications locales reconnues. Contactez-nous pour plus d'informations."
        },
        {
          question: "Que faire en cas de problème de qualité ?",
          answer: "Contactez immédiatement notre service client avec photos et description du problème. Nous nous engageons à résoudre le problème dans les 48h et à vous rembourser si nécessaire."
        }
      ]
    },
    {
      category: 'Logistique et Transport',
      questions: [
        {
          question: "Comment sont organisés les transports ?",
          answer: "Nous travaillons avec des partenaires logistiques certifiés. Les produits sont collectés chez les vendeurs, stockés dans nos entrepôts sécurisés, puis expédiés aux acheteurs."
        },
        {
          question: "Qui paie les frais de transport ?",
          answer: "Les frais de transport sont généralement à la charge de l'acheteur, sauf accord contraire. Ils sont calculés automatiquement selon le poids, volume et destination."
        },
        {
          question: "Comment sont emballés les produits ?",
          answer: "Nos partenaires logistiques utilisent des emballages adaptés à chaque type de produit : cartons renforcés, palettes, conteneurs réfrigérés pour les produits frais."
        }
      ]
    },
    {
      category: 'Support et Contact',
      questions: [
        {
          question: "Comment contacter le support client ?",
          answer: "Vous pouvez nous contacter par email (support@africa-export.com), téléphone (+221 33 123 45 67), WhatsApp (+221 77 123 45 67) ou via le formulaire de contact sur notre site."
        },
        {
          question: "Quels sont vos horaires de support ?",
          answer: "Notre équipe support est disponible du lundi au vendredi de 8h à 18h GMT, et le samedi de 9h à 13h GMT. Pour les urgences, nous répondons 24h/24."
        },
        {
          question: "Comment signaler un problème technique ?",
          answer: "Utilisez le formulaire de contact en sélectionnant 'Support technique' ou envoyez un email à tech-support@africa-export.com avec une description détaillée du problème."
        }
      ]
    }
  ];

  const filteredData = faqData.map(category => ({
    ...category,
    questions: category.questions.filter(q =>
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Questions Fréquentes
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Trouvez rapidement les réponses à vos questions
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Barre de recherche */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <input
              type="text"
              placeholder="Rechercher une question..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
        </div>

        {/* FAQ par catégorie */}
        <div className="max-w-4xl mx-auto space-y-8">
          {filteredData.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="bg-gray-50 px-6 py-4">
                <h2 className="text-xl font-semibold text-gray-900">{category.category}</h2>
              </div>
              
              <div className="divide-y divide-gray-200">
                {category.questions.map((item, questionIndex) => {
                  const itemIndex = `${categoryIndex}-${questionIndex}`;
                  const isOpen = openItems.has(itemIndex);
                  
                  return (
                    <div key={questionIndex} className="px-6">
                      <button
                        onClick={() => toggleItem(itemIndex)}
                        className="w-full py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                      >
                        <span className="font-medium text-gray-900 pr-4">
                          {item.question}
                        </span>
                        {isOpen ? (
                          <FaChevronUp className="text-gray-400 flex-shrink-0" />
                        ) : (
                          <FaChevronDown className="text-gray-400 flex-shrink-0" />
                        )}
      </button>
                      
      {isOpen && (
                        <div className="pb-4">
                          <p className="text-gray-600 leading-relaxed">
                            {item.answer}
          </p>
        </div>
      )}
    </div>
  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Section contact si aucune réponse trouvée */}
        {searchTerm && filteredData.length === 0 && (
          <div className="max-w-2xl mx-auto text-center mt-12">
            <div className="bg-white rounded-lg shadow-sm p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Aucune réponse trouvée
              </h3>
              <p className="text-gray-600 mb-6">
                Nous n'avons pas trouvé de réponse à votre question. N'hésitez pas à nous contacter directement.
              </p>
              <div className="space-y-3">
                <a
                  href="/contact"
                  className="inline-block px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Nous contacter
                </a>
                <button
                  onClick={() => setSearchTerm('')}
                  className="block mx-auto px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Voir toutes les questions
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Section contact */}
        <div className="max-w-4xl mx-auto mt-16">
          <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Vous n'avez pas trouvé votre réponse ?
            </h3>
            <p className="text-gray-600 mb-6">
              Notre équipe support est là pour vous aider. Contactez-nous et nous vous répondrons dans les plus brefs délais.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Nous contacter
              </a>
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

export default FAQPage;