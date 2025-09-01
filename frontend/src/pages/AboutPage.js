import React from 'react';
import { Link } from 'react-router-dom';
import { FaHandshake, FaLeaf, FaUsers, FaCertificate } from 'react-icons/fa';

const AboutPage = () => {
  const stats = [
    { number: '500+', label: 'Producteurs partenaires' },
    { number: '1000+', label: 'Produits certifiés' },
    { number: '50+', label: 'Pays d\'exportation' },
    { number: '10M€', label: 'Volume d\'échanges' }
  ];

  const values = [
    {
      icon: <FaLeaf className="text-3xl" />,
      title: 'Durabilité',
      description: 'Promouvoir une agriculture durable et respectueuse de l\'environnement'
    },
    {
      icon: <FaHandshake className="text-3xl" />,
      title: 'Commerce équitable',
      description: 'Assurer des conditions commerciales justes pour tous les acteurs'
    },
    {
      icon: <FaUsers className="text-3xl" />,
      title: 'Communauté',
      description: 'Soutenir les communautés locales et le développement rural'
    },
    {
      icon: <FaCertificate className="text-3xl" />,
      title: 'Qualité',
      description: 'Garantir des produits de haute qualité selon les standards internationaux'
    }
  ];

  const team = [
    {
      name: 'Mamadou Diallo',
      role: 'Directeur Général',
      bio: 'Expert en commerce international avec 15 ans d\'expérience dans l\'export africain',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Fatou Sall',
      role: 'Directrice Commerciale',
      bio: 'Spécialiste en développement des marchés et relations partenaires',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Ousmane Ba',
      role: 'Directeur Technique',
      bio: 'Expert en technologies agricoles et systèmes de traçabilité',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            À propos d'Africa Export Platform
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            La plateforme de référence pour l'export des produits agricoles d'Afrique de l'Ouest
          </p>
        </div>
      </section>

      {/* Notre Mission */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Notre Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Africa Export Platform est née de la volonté de digitaliser et faciliter 
                le commerce international des produits agricoles d'Afrique de l'Ouest. 
                Notre mission est de connecter les producteurs locaux aux marchés 
                internationaux tout en préservant la qualité et l'authenticité des produits.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Nous croyons au potentiel immense de l'agriculture africaine et à 
                l'importance de créer des ponts commerciaux durables entre l'Afrique 
                et le reste du monde.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/products"
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Explorer nos produits
                </Link>
                <Link
                  to="/contact"
                  className="px-6 py-3 border-2 border-green-600 text-green-600 rounded-lg hover:bg-green-600 hover:text-white transition-colors"
                >
                  Nous contacter
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&h=400&fit=crop"
                alt="Agriculture africaine"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Statistiques */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Notre Impact
            </h2>
            <p className="text-xl text-gray-300">
              Des chiffres qui parlent de notre engagement
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-green-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nos Valeurs */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nos Valeurs
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Les principes qui guident nos actions au quotidien
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notre Histoire */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
      <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
              Notre Histoire
            </h2>
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">2020 - La Genèse</h3>
                  <p className="text-gray-600">
                    Fondée par des experts du commerce international et de l'agriculture, 
                    Africa Export Platform est née de la constatation que de nombreux 
                    producteurs africains avaient du mal à accéder aux marchés internationaux.
                  </p>
                </div>
                <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-4xl font-bold">
                  2020
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row-reverse items-center gap-8">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">2021 - Le Développement</h3>
                  <p className="text-gray-600">
                    Lancement de la première version de la plateforme avec 100 producteurs 
                    partenaires et l'intégration des premiers systèmes de paiement mobile.
                  </p>
                </div>
                <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-4xl font-bold">
                  2021
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">2022 - L'Expansion</h3>
                  <p className="text-gray-600">
                    Extension à 5 pays d'Afrique de l'Ouest et partenariats avec des 
                    institutions financières pour le financement des exportations.
                  </p>
                </div>
                <div className="w-32 h-32 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 text-4xl font-bold">
                  2022
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row-reverse items-center gap-8">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">2023 - L'Innovation</h3>
                  <p className="text-gray-600">
                    Intégration de l'IA pour les recommandations, système de traçabilité 
                    blockchain et lancement de l'application mobile.
                  </p>
                </div>
                <div className="w-32 h-32 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 text-4xl font-bold">
                  2023
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Notre Équipe */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Notre Équipe
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Des experts passionnés par l'agriculture africaine et le commerce international
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-green-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Rejoignez-nous dans cette aventure
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Que vous soyez producteur, acheteur ou partenaire, découvrez comment 
            Africa Export Platform peut transformer vos échanges commerciaux
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="px-8 py-3 bg-white text-green-600 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              Créer un compte
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3 border-2 border-white text-white rounded-lg font-medium hover:bg-white hover:text-green-600 transition-colors"
            >
              Nous contacter
            </Link>
        </div>
      </div>
      </section>
    </div>
  );
};

export default AboutPage;