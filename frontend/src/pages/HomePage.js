import React, { useState, useEffect, useMemo } from 'react';
import { t } from '../utils/i18n';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from 'react-query';
import { useSelector } from 'react-redux';
import { FaArrowRight, FaTruck, FaShieldAlt, FaGlobe, FaHandshake, FaLeaf, FaUsers, FaCertificate, FaMapMarkedAlt } from 'react-icons/fa';

// Composants
import LoadingSpinner from '../components/common/LoadingSpinner';
import ProductCard from '../components/products/ProductCard';

// Services
import productService from '../services/productService';

// Données statiques déplacées hors du composant
const SLIDES = [
  {
    id: 1,
    title: "Le portail du 'Made in West Africa'",
    subtitle: "Répertoire des professionnels, produits et informations utiles",
    description: "Découvrez les meilleurs produits agricoles d'Afrique de l'Ouest : céréales, légumineuses, fruits tropicaux et épices authentiques.",
    image: "/images/hero-1.svg",
    cta: "Annuaire des exportateurs",
    link: "/products"
  },
  {
    id: 2,
    title: "Commerce International Simplifié",
    subtitle: "Connectez-vous avec des producteurs et acheteurs du monde entier",
    description: "Notre plateforme facilite les échanges commerciaux entre l'Afrique de l'Ouest et le reste du monde.",
    image: "/images/hero-2.svg",
    cta: "Commencer à exporter",
    link: "/register"
  },
  {
    id: 3,
    title: "Qualité Certifiée & Traçabilité",
    subtitle: "Des produits certifiés selon les standards internationaux",
    description: "Tous nos produits sont sélectionnés avec soin et répondent aux normes d'export internationales.",
    image: "/images/hero-3.svg",
    cta: "Informations utiles",
    link: "/about"
  }
];

const CATEGORIES = [
  {
    id: 'cereals',
    name: 'Productions Céréalières',
    description: 'Riz, mil, sorgho, maïs, fonio',
    icon: '🌾',
    color: 'from-yellow-400 to-orange-500',
    link: '/products?category=cereals',
    count: '150+ produits'
  },
  {
    id: 'legumes',
    name: 'Légumineuses & Oléagineux',
    description: 'Haricot, arachide, sésame, karité',
    icon: '🫘',
    color: 'from-green-400 to-emerald-500',
    link: '/products?category=legumes',
    count: '80+ produits'
  },
  {
    id: 'fruits',
    name: 'Fruits Tropicaux',
    description: 'Mangue, banane, ananas, papaye',
    icon: '🥭',
    color: 'from-pink-400 to-rose-500',
    link: '/products?category=fruits',
    count: '120+ produits'
  },
  {
    id: 'spices',
    name: 'Épices & Condiments',
    description: 'Poivre, gingembre, curcuma, piment',
    icon: '🌶️',
    color: 'from-red-400 to-pink-500',
    link: '/products?category=spices',
    count: '60+ produits'
  },
  {
    id: 'processed',
    name: 'Produits Transformés',
    description: 'Huiles, farines, conserves',
    icon: '🏭',
    color: 'from-blue-400 to-indigo-500',
    link: '/products?category=processed',
    count: '90+ produits'
  },
  {
    id: 'artisanat',
    name: 'Artisanat & Textile',
    description: 'Coton, tissus, objets d\'art',
    icon: '🎨',
    color: 'from-purple-400 to-pink-500',
    link: '/products?category=artisanat',
    count: '40+ produits'
  }
];

const ADVANTAGES = [
  {
    icon: FaGlobe,
    title: "Commerce International",
    description: "Connectez-vous avec des acheteurs du monde entier"
  },
  {
    icon: FaHandshake,
    title: "Transactions Sécurisées",
    description: "Paiements sécurisés et protection des données"
  },
  {
    icon: FaTruck,
    title: "Logistique Optimisée",
    description: "Transport et livraison organisés pour vous"
  },
  {
    icon: FaShieldAlt,
    title: "Qualité Garantie",
    description: "Produits certifiés et contrôlés"
  }
];

const HomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector(state => state.auth);



  // Récupérer les produits du localStorage
  const [localProducts, setLocalProducts] = useState([]);
  
  useEffect(() => {
    const savedProducts = JSON.parse(localStorage.getItem('sellerProducts') || '[]');
    setLocalProducts(savedProducts.slice(0, 4));
  }, []);

  // Récupérer les produits vedettes
  const { data: featuredProducts, isLoading: featuredLoading } = useQuery(
    'featuredProducts',
    () => productService.getFeaturedProducts(),
    {
      staleTime: 5 * 60 * 1000, // 5 minutes
    }
  );

  // Mémoriser les produits filtrés pour éviter les recalculs
  const displayedProducts = useMemo(() => {
    const apiProducts = Array.isArray(featuredProducts?.data) ? featuredProducts.data : [];
    const allProducts = [...apiProducts, ...localProducts];
    return allProducts.slice(0, 8);
  }, [featuredProducts?.data, localProducts]);

  // Auto-play du carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-50 via-white to-teal-50 overflow-hidden">
        {/* Carousel */}
        <div className="relative h-full">
          {SLIDES.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/30 z-10" />
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/1200x600/667eea/ffffff?text=Africa+Export+Platform';
                }}
              />
            </div>
          ))}

          {/* Contenu du hero */}
          <div className="relative z-20 pt-20 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="text-left">
                  <div className="inline-flex items-center bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                    🌍 Made in West Africa
                  </div>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                    Connectez l'Afrique
                    <span className="text-emerald-600"> au monde</span>
                  </h1>
                  <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                    La première plateforme d'export-import dédiée aux produits locaux d'Afrique de l'Ouest. 
                    Vendez, achetez et investissez en toute confiance.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      to="/register"
                      className="px-8 py-4 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors duration-200 text-center shadow-lg"
                    >
                      Commencer maintenant
                    </Link>
                    <Link
                      to="/products"
                      className="px-8 py-4 border-2 border-emerald-600 text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-colors duration-200 text-center"
                    >
                      Explorer les produits
                    </Link>
                  </div>
                </div>
                <div className="relative">
                  <div className="relative z-10">
                    <img
                      src="https://via.placeholder.com/600x400/10b981/ffffff?text=Africa+Export+Platform"
                      alt="Africa Export Platform"
                      className="w-full h-auto rounded-2xl shadow-2xl"
                    />
                  </div>
                  <div className="absolute -top-4 -right-4 w-72 h-72 bg-emerald-200 rounded-full opacity-20 -z-10" />
                  <div className="absolute -bottom-4 -left-4 w-48 h-48 bg-teal-200 rounded-full opacity-20 -z-10" />
                </div>
              </div>
            </div>
          </div>

          {/* Indicateurs du carousel */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-2">
            {SLIDES.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentSlide ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Catégories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('home.categories.title', 'Explorez nos catégories')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Découvrez une large gamme de produits agricoles locaux d'Afrique de l'Ouest
            </p>
          </div>

          <div className="products-grid-modern">
            {CATEGORIES.map((category) => (
              <Link key={category.id} to={category.link} className="group">
                <div className={`bg-gradient-to-br ${category.color} rounded-xl p-6 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-xl`}>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-4xl">{category.icon}</span>
                    <span className="text-sm bg-white/20 px-2 py-1 rounded-full">{category.count}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{category.name}</h3>
                  <p className="text-white/90 text-sm mb-3">{category.description}</p>
                  <div className="flex items-center text-sm font-medium group-hover:translate-x-1 transition-transform">
                    Voir les produits <FaArrowRight className="ml-2" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section Made in West Africa */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <FaLeaf className="mr-2" />
              Made in West Africa
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Authentiques produits d'Afrique de l'Ouest
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Découvrez notre sélection de produits authentiques, cultivés et transformés par nos partenaires locaux selon les traditions ancestrales et les standards modernes de qualité.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-4">
                <FaMapMarkedAlt className="text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Origine Certifiée</h3>
              <p className="text-gray-600">Traçabilité complète de la ferme à l'export</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-4">
                <FaUsers className="text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Producteurs Locaux</h3>
              <p className="text-gray-600">Soutien direct aux communautés agricoles</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 mx-auto mb-4">
                <FaCertificate className="text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Qualité Garantie</h3>
              <p className="text-gray-600">Conformité aux normes internationales</p>
            </div>
          </div>
        </div>
      </section>

      {/* Produits vedettes */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('home.featured.title', 'Produits vedettes')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Les produits les plus populaires et de haute qualité
            </p>
          </div>

          {featuredLoading ? (
            <LoadingSpinner />
          ) : (
            <div className="products-grid-modern">
              {displayedProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}

          <div className="text-center mt-8">
            <Link
              to="/products"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
            >
              Voir tous les produits
              <FaArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Informations utiles */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Informations utiles pour l'export
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Tout ce que vous devez savoir pour exporter depuis l'Afrique de l'Ouest
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Link to="/export-guide" className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="text-blue-600 text-2xl mb-3">📋</div>
              <h3 className="font-semibold text-gray-900 mb-2">Formalités d'exportation</h3>
              <p className="text-gray-600 text-sm">Procédures et documents requis</p>
            </Link>
            <Link to="/market-info" className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="text-green-600 text-2xl mb-3">📊</div>
              <h3 className="font-semibold text-gray-900 mb-2">Informations marchés</h3>
              <p className="text-gray-600 text-sm">Tendances et opportunités</p>
            </Link>
            <Link to="/certifications" className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="text-yellow-600 text-2xl mb-3">🏆</div>
              <h3 className="font-semibold text-gray-900 mb-2">Certifications</h3>
              <p className="text-gray-600 text-sm">Standards et labels qualité</p>
            </Link>
            <Link to="/logistics" className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="text-purple-600 text-2xl mb-3">🚢</div>
              <h3 className="font-semibold text-gray-900 mb-2">Logistique</h3>
              <p className="text-gray-600 text-sm">Transport et livraison</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Avantages */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('home.advantages.title', 'Pourquoi choisir Africa Export Platform ?')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Une plateforme complète pour faciliter vos échanges commerciaux
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ADVANTAGES.map((advantage, index) => {
              const IconComponent = advantage.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                    <IconComponent className="text-3xl" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {advantage.title}
                  </h3>
                  <p className="text-gray-600">
                    {advantage.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Statistiques */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              La plateforme de confiance pour l'Afrique
            </h2>
            <p className="text-lg text-gray-600">
              Des chiffres qui parlent de notre impact
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌾</span>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">500+</div>
              <div className="text-gray-600 font-medium">Producteurs</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📦</span>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">1,000+</div>
              <div className="text-gray-600 font-medium">Produits</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌍</span>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">50+</div>
              <div className="text-gray-600 font-medium">Pays</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💰</span>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">€2M+</div>
              <div className="text-gray-600 font-medium">Transactions</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('home.cta.title', 'Prêt à commencer ?')}
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Rejoignez notre plateforme et commencez à vendre ou acheter des produits locaux d'Afrique de l'Ouest
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="px-8 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200"
            >
              Créer un compte
            </Link>
            <Link
              to="/products"
              className="px-8 py-3 border-2 border-white text-white rounded-lg font-medium hover:bg-white hover:text-blue-600 transition-colors duration-200"
            >
              Explorer les produits
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage; 