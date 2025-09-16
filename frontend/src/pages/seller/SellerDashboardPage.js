import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useQuery } from 'react-query';
import { toast } from 'react-hot-toast';
import { 
  FiUsers, FiPackage, FiShoppingBag, FiDollarSign, FiTrendingUp,
  FiSettings, FiBarChart2, FiHome, FiAlertTriangle,
  FiCheckCircle, FiRefreshCw, FiUserCheck, FiTag,
  FiBell, FiTarget, FiActivity, FiChevronRight, FiPlus
} from 'react-icons/fi';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import sellerService from '../../services/sellerService';
import DashboardNavigation from '../../components/navigation/DashboardNavigation';

const SellerDashboardPage = () => {
  const { user } = useSelector((state) => state.auth);
  const [activeSection, setActiveSection] = useState('dashboard');

  // Récupération des données du dashboard
  const { data: dashboardData, isLoading: dashboardLoading, refetch: refetchDashboard } = useQuery(
    'sellerDashboard',
    () => sellerService.getDashboard(),
    {
      onSuccess: (data) => {
        console.log('📊 Seller Dashboard:', data);
      },
      onError: (error) => {
        console.error('❌ Erreur dashboard vendeur:', error);
        toast.error('Erreur lors du chargement du dashboard');
      }
    }
  );

  // Récupération des statistiques détaillées
  const { data: statsData, isLoading: statsLoading, error: statsError } = useQuery(
    'sellerStats',
    () => sellerService.getDashboardStats(),
    {
      onSuccess: (data) => {
        console.log('📈 Seller Stats:', data);
      },
      onError: (error) => {
        console.error('❌ Erreur stats vendeur:', error);
        toast.error('Erreur lors du chargement des statistiques');
      }
    }
  );

  // Récupération des commandes du vendeur (pour usage futur)
  // const { data: ordersData, isLoading: ordersLoading } = useQuery(
  //   'sellerOrders',
  //   () => sellerService.getOrders(),
  //   {
  //     onSuccess: (data) => {
  //       console.log('🛒 Seller Orders:', data);
  //     },
  //     onError: (error) => {
  //       console.error('❌ Erreur commandes vendeur:', error);
  //       toast.error('Erreur lors du chargement des commandes');
  //     }
  //   }
  // );

  // Extraction des données dynamiques
  const dashboard = dashboardData?.data || {};
  const stats = statsData?.data || {};
  const products = dashboard?.topProducts || [];
  const orders = dashboard?.recentOrders || [];
  const overview = dashboard?.overview || {};

  // Navigation items pour le dashboard vendeur
  const navigationItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: FiHome },
    { id: 'products', label: 'Mes produits', icon: FiPackage },
    { id: 'orders', label: 'Commandes', icon: FiShoppingBag },
    { id: 'analytics', label: 'Analyses', icon: FiBarChart2 },
    { id: 'profile', label: 'Profil', icon: FiUserCheck },
    { id: 'settings', label: 'Paramètres', icon: FiSettings }
  ];

  // Cartes du dashboard avec données dynamiques
  const dashboardCards = [
    {
      title: 'Produits actifs',
      description: 'Gérez votre catalogue de produits',
      icon: FiPackage,
      link: '/seller/products',
      bgColor: 'bg-blue-100',
      color: 'text-blue-600',
      count: overview?.activeProducts || 0,
      status: overview?.activeProducts > 0 ? 'Actif' : 'Aucun',
      subCount: `${overview?.totalProducts || 0} au total`
    },
    {
      title: 'Commandes',
      description: 'Suivez vos ventes et commandes',
      icon: FiShoppingBag,
      link: '/seller/orders',
      bgColor: 'bg-green-100',
      color: 'text-green-600',
      count: overview?.totalOrders || 0,
      status: overview?.pendingOrders > 0 ? 'En attente' : 'Aucun',
      subCount: `${overview?.pendingOrders || 0} en attente`
    },
    {
      title: 'Chiffre d\'affaires',
      description: 'Revenus générés ce mois',
      icon: FiDollarSign,
      link: '/seller/analytics',
      bgColor: 'bg-purple-100',
      color: 'text-purple-600',
      count: overview?.monthlyRevenue || 0,
      isCurrency: true,
      status: overview?.monthlyRevenue > 0 ? 'Croissance' : 'Début'
    },
    {
      title: 'Clients uniques',
      description: 'Base de clients uniques',
      icon: FiUsers,
      link: '/seller/analytics',
      bgColor: 'bg-indigo-100',
      color: 'text-indigo-600',
      count: overview?.uniqueCustomers || 0,
      status: 'Actifs'
    },
    {
      title: 'Commandes livrées',
      description: 'Commandes complétées',
      icon: FiCheckCircle,
      link: '/seller/orders',
      bgColor: 'bg-emerald-100',
      color: 'text-emerald-600',
      count: overview?.completedOrders || 0,
      status: overview?.completedOrders > 0 ? 'Livrées' : 'Aucune'
    },
    {
      title: 'Revenus totaux',
      description: 'Chiffre d\'affaires total',
      icon: FiTrendingUp,
      link: '/seller/analytics',
      bgColor: 'bg-yellow-100',
      color: 'text-yellow-600',
      count: overview?.totalRevenue || 0,
      isCurrency: true,
      status: overview?.totalRevenue > 0 ? 'Excellent' : 'Début'
    }
  ];

  // Fonction pour formater les prix
  const formatPrice = (price) => {
    if (!price) return '0 FCFA';
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF',
      minimumFractionDigits: 0
    }).format(price).replace('XOF', 'FCFA');
  };

  if (statsLoading) {
    return <LoadingSpinner />;
  }

  if (statsError) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <FiAlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Erreur de chargement</h2>
          <p className="text-gray-600">Impossible de charger les données du dashboard</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Navigation */}
      <DashboardNavigation 
        user={user}
        navigationItems={navigationItems}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        userType="seller"
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {navigationItems.find(item => item.id === activeSection)?.label || 'Tableau de bord'}
              </h1>
              <p className="text-gray-600 mt-1">
                {activeSection === 'dashboard' ? 'Bienvenue dans votre espace vendeur' : 'Gérez votre boutique en ligne'}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <FiBell className="w-5 h-5" />
              </button>
              <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <FiSettings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="flex-1 p-6">
          {activeSection === 'dashboard' && (
            <div className="space-y-6">
              {/* Status Overview */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">Vue d'ensemble</h2>
                  <span className="text-sm text-gray-500">Connecté, sécurisé</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <FiActivity className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Statut de la boutique</p>
                      <p className="text-lg font-semibold text-gray-900">Active</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <FiUsers className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Clients uniques</p>
                      <p className="text-lg font-semibold text-gray-900">{overview?.uniqueCustomers || 0}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <FiTarget className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">Commandes récentes</p>
                      <p className="text-lg font-semibold text-gray-900">{orders?.length || 0}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dashboard Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {dashboardCards.map((card, index) => {
                  const Icon = card.icon;
                  return (
                    <Link
                      key={index}
                      to={card.link}
                      className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow group"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-12 h-12 ${card.bgColor} rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform`}>
                          <Icon className={`w-6 h-6 ${card.color}`} />
                        </div>
                        <FiChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600" />
                      </div>

                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{card.title}</h3>
                      <p className="text-sm text-gray-600 mb-4">{card.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            card.status === 'Actif' ? 'bg-green-100 text-green-800' :
                            card.status === 'En attente' ? 'bg-orange-100 text-orange-800' :
                            card.status === 'Aucun' ? 'bg-gray-100 text-gray-800' :
                            card.status === 'Rupture' ? 'bg-red-100 text-red-800' :
                            card.status === 'Disponible' ? 'bg-blue-100 text-blue-800' :
                            card.status === 'Croissance' ? 'bg-green-100 text-green-800' :
                            card.status === 'Début' ? 'bg-gray-100 text-gray-800' :
                            card.status === 'Actifs' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {card.status}
                          </span>
                          {card.subCount && (
                            <span className="text-xs text-gray-500 mt-1">{card.subCount}</span>
                          )}
                        </div>
                        {card.count !== null && (
                          <span className="text-lg font-bold text-gray-900">
                            {card.isCurrency ? formatPrice(card.count) : card.count}
                          </span>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>

              {/* Alertes et notifications */}
              {stats?.alerts && stats.alerts.length > 0 && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Alertes importantes</h3>
                  <div className="space-y-3">
                    {stats.alerts.map((alert, index) => (
                      <div key={index} className={`p-4 rounded-lg border-l-4 ${
                        alert.type === 'warning' ? 'bg-orange-50 border-orange-500' :
                        alert.type === 'info' ? 'bg-blue-50 border-blue-500' :
                        'bg-green-50 border-green-500'
                      }`}>
                        <p className={`font-medium ${
                          alert.type === 'warning' ? 'text-orange-800' :
                          alert.type === 'info' ? 'text-blue-800' :
                          'text-green-800'
                        }`}>
                          {alert.message}
                        </p>
                        <button className={`text-sm mt-2 ${
                          alert.type === 'warning' ? 'text-orange-600 hover:text-orange-800' :
                          alert.type === 'info' ? 'text-blue-600 hover:text-blue-800' :
                          'text-green-600 hover:text-green-800'
                        }`}>
                          {alert.action} →
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Produits vendus récemment */}
              {stats?.recentOrders && stats.recentOrders.length > 0 && (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Produits Vendus Récemment</h3>
                    <Link to="/seller/products" className="text-sm text-blue-600 hover:text-blue-800">
                      Gérer tous →
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(() => {
                      // Extraire les produits uniques des commandes récentes
                      const uniqueProducts = new Map();
                      stats.recentOrders.forEach(order => {
                        order.items.forEach(item => {
                          if (item.product && !uniqueProducts.has(item.product._id)) {
                            uniqueProducts.set(item.product._id, {
                              ...item.product,
                              quantity: item.quantity,
                              unitPrice: item.unitPrice,
                              totalPrice: item.totalPrice
                            });
                          }
                        });
                      });
                      
                      return Array.from(uniqueProducts.values()).slice(0, 4).map((product, index) => (
                        <div key={index} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                          <div className="flex items-center space-x-3">
                            {product.images && product.images.length > 0 ? (
                              <img 
                                src={product.images[0]} 
                                alt={product.name}
                                className="w-12 h-12 object-cover rounded-lg"
                              />
                            ) : (
                              <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                                <FiPackage className="w-6 h-6 text-gray-400" />
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-medium text-gray-900 truncate">{product.name}</h4>
                              <p className="text-xs text-gray-500">Quantité: {product.quantity}</p>
                              <p className="text-xs text-gray-600">{formatPrice(product.unitPrice)} / unité</p>
                            </div>
                          </div>
                        </div>
                      ));
                    })()}
                  </div>
                </div>
              )}

              {/* Commandes récentes et Dépenses par catégorie */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Commandes récentes */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Commandes récentes</h3>
                    <Link to="/seller/orders" className="text-sm text-blue-600 hover:text-blue-800">
                      Voir toutes →
                    </Link>
                  </div>
                  <div className="space-y-3">
                    {stats?.recentOrders?.slice(0, 5).map((order, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-semibold">
                          #{order.orderNumber}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-gray-900">{formatPrice(order.totalAmount)}</p>
                            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                              order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                              order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              order.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                              order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {order.status === 'delivered' ? 'Livrée' :
                               order.status === 'pending' ? 'En attente' :
                               order.status === 'processing' ? 'En cours' :
                               order.status === 'cancelled' ? 'Annulée' :
                               order.status}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500">
                            {order.items?.length || 0} article{order.items?.length > 1 ? 's' : ''} • {new Date(order.createdAt).toLocaleDateString('fr-FR')}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Dépenses par catégorie */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Ventes par catégorie</h3>
                  <div className="space-y-3">
                    {stats?.categorySales?.map((category, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                            <FiTag className="w-4 h-4 text-blue-600" />
                          </div>
                          <span className="text-sm font-medium text-gray-900">{category.name}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-gray-900">{formatPrice(category.amount)}</p>
                          <p className="text-xs text-gray-500">{category.count} ventes</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Section Produits */}
          {activeSection === 'products' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Mes Produits</h2>
                <div className="flex space-x-3">
                  <button 
                    onClick={() => refetchDashboard()}
                    className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 flex items-center space-x-2"
                  >
                    <FiRefreshCw className="w-4 h-4" />
                    <span>Actualiser</span>
                  </button>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2">
                    <FiPlus className="w-4 h-4" />
                    <span>Ajouter un produit</span>
                  </button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {dashboardLoading ? (
                  <div className="col-span-full flex justify-center py-8">
                    <LoadingSpinner />
                  </div>
                ) : products.length === 0 ? (
                  <div className="col-span-full text-center py-8">
                    <FiPackage className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Aucun produit trouvé</p>
                  </div>
                ) : (
                  products.map((product, index) => (
                  <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                    <div className="h-48 bg-gray-200 flex items-center justify-center">
                      {product.images && product.images.length > 0 ? (
                        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                      ) : (
                        <FiPackage className="w-12 h-12 text-gray-400" />
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-blue-600">{formatPrice(product.price)}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          product.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {product.status === 'approved' ? 'Approuvé' : 'En attente'}
                        </span>
                      </div>
                    </div>
                  </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Section Commandes */}
          {activeSection === 'orders' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">Commandes</h2>
              
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Commande</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Montant</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {dashboardLoading ? (
                        <tr>
                          <td colSpan="5" className="px-6 py-4 text-center">
                            <LoadingSpinner />
                          </td>
                        </tr>
                      ) : orders.length === 0 ? (
                        <tr>
                          <td colSpan="5" className="px-6 py-4 text-center text-gray-500">
                            Aucune commande trouvée
                          </td>
                        </tr>
                      ) : (
                        orders.map((order, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {order.orderNumber}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {order.user?.firstName} {order.user?.lastName}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {formatPrice(order.totalAmount)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                              order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              order.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {order.status === 'delivered' ? 'Livré' :
                               order.status === 'pending' ? 'En attente' :
                               order.status === 'processing' ? 'En cours' : order.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(order.createdAt).toLocaleDateString('fr-FR')}
                          </td>
                        </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Section Profil */}
          {activeSection === 'profile' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">Profil</h2>
              
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center space-x-6 mb-6">
                  <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-purple-600">CD</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{user?.firstName} {user?.lastName}</h3>
                    <p className="text-gray-600">{user?.email}</p>
                    <p className="text-sm text-blue-600 font-medium">Vendeur</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
                    <input type="text" value={user?.firstName || ''} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" readOnly />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
                    <input type="text" value={user?.lastName || ''} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" readOnly />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input type="email" value={user?.email || ''} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" readOnly />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                    <input type="tel" value={user?.phone || ''} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" readOnly />
                  </div>
                </div>
                
                <div className="mt-6">
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                    Modifier le profil
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Section Analyses */}
          {activeSection === 'analytics' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">Analyses</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <FiDollarSign className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">Chiffre d'affaires</p>
                      <p className="text-2xl font-bold text-gray-900">{formatPrice(stats?.revenue?.total || 0)}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <FiShoppingBag className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">Commandes</p>
                      <p className="text-2xl font-bold text-gray-900">{stats?.orders?.total || 0}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <FiUsers className="w-6 h-6 text-purple-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">Clients</p>
                      <p className="text-2xl font-bold text-gray-900">{stats?.customers || 0}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                      <FiPackage className="w-6 h-6 text-orange-600" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-500">Produits</p>
                      <p className="text-2xl font-bold text-gray-900">{stats?.products?.total || 0}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Section Paramètres */}
          {activeSection === 'settings' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">Paramètres</h2>
              
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Notifications</h3>
                    <div className="space-y-3">
                      <label className="flex items-center">
                        <input type="checkbox" className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50" defaultChecked />
                        <span className="ml-2 text-sm text-gray-700">Nouvelles commandes</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50" defaultChecked />
                        <span className="ml-2 text-sm text-gray-700">Messages clients</span>
                      </label>
                      <label className="flex items-center">
                        <input type="checkbox" className="rounded border-gray-300 text-blue-600 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50" />
                        <span className="ml-2 text-sm text-gray-700">Promotions</span>
                      </label>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Boutique</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nom de la boutique</label>
                        <input type="text" value="Boutique de Cece" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" readOnly />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" placeholder="Décrivez votre boutique..."></textarea>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-end">
                    <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                      Sauvegarder
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SellerDashboardPage;