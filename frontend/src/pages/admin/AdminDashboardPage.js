import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useQuery } from 'react-query';
import { toast } from 'react-hot-toast';
import { 
  FiUsers, 
  FiPackage, 
  FiShoppingBag, 
  FiDollarSign,
  FiTrendingUp,
  FiShield,
  FiSettings,
  FiMail,
  FiBarChart2,
  FiHome,
  FiAlertTriangle,
  FiCheckCircle,
  FiClock,
  FiEye
} from 'react-icons/fi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import adminService from '../../services/adminService';
import DashboardNavigation from '../../components/navigation/DashboardNavigation';

const AdminDashboardPage = () => {
  const { user } = useSelector(state => state.auth);
  const [activeSection, setActiveSection] = useState('dashboard');

  // Debug de l'authentification
  React.useEffect(() => {
    console.log('🔍 Admin Dashboard - User:', user);
    console.log('🔍 Admin Dashboard - Token:', localStorage.getItem('token'));
  }, [user]);

  // Récupérer les données du dashboard admin
  const { data: dashboardData, isLoading, error } = useQuery(
    'adminDashboard',
    adminService.getDashboard,
    {
      staleTime: 5 * 60 * 1000, // 5 minutes
      refetchInterval: 30000, // Rafraîchir toutes les 30 secondes
      onSuccess: (data) => {
        console.log('✅ Dashboard data received:', data);
      },
      onError: (error) => {
        console.error('❌ Dashboard error:', error);
        toast.error('Erreur lors du chargement du tableau de bord');
      }
    }
  );

  // Extraire les données
  const totalUsers = dashboardData?.totalUsers || 0;
  const totalProducts = dashboardData?.totalProducts || 0;
  const totalOrders = dashboardData?.totalOrders || 0;
  const totalRevenue = dashboardData?.totalRevenue || 0;
  const totalCommission = dashboardData?.totalCommission || 0;

  // Fonction pour formater les prix
  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF'
    }).format(price);
  };

  // Navigation items for admin
  const navigationItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: FiHome, link: '/admin' },
    { id: 'users', label: 'Utilisateurs', icon: FiUsers, link: '/admin/users' },
    { id: 'products', label: 'Produits', icon: FiPackage, link: '/admin/products' },
    { id: 'orders', label: 'Commandes', icon: FiShoppingBag, link: '/admin/orders' },
    { id: 'analytics', label: 'Analytics', icon: FiBarChart2, link: '/admin/analytics' },
    { id: 'security', label: 'Sécurité', icon: FiShield, link: '/admin/security' },
    { id: 'settings', label: 'Paramètres', icon: FiSettings, link: '/admin/settings' },
    { id: 'support', label: 'Support', icon: FiMail, link: '/admin/support' }
  ];

  // Cartes de statistiques
  const dashboardCards = [
    {
      title: 'Total Utilisateurs',
      value: totalUsers,
      icon: FiUsers,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      link: '/admin/users'
    },
    {
      title: 'Total Produits',
      value: totalProducts,
      icon: FiPackage,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      link: '/admin/products'
    },
    {
      title: 'Total Commandes',
      value: totalOrders,
      icon: FiShoppingBag,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      link: '/admin/orders'
    },
    {
      title: 'Chiffre d\'affaires',
      value: formatPrice(totalRevenue),
      icon: FiDollarSign,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      link: '/admin/analytics'
    },
    {
      title: 'Commission totale',
      value: formatPrice(totalCommission),
      icon: FiTrendingUp,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      link: '/admin/analytics'
    }
  ];

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">Erreur lors du chargement du tableau de bord</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Navigation */}
        <DashboardNavigation 
          user={user} 
          navigationItems={navigationItems}
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          userType="admin"
        />

        {/* Contenu principal */}
        <div className="flex-1 p-6">
          {/* En-tête */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Tableau de bord Admin</h1>
            <p className="text-gray-600 mt-2">Vue d'ensemble de la plateforme Africa Export</p>
          </div>

          {/* Cartes de statistiques */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-8">
            {dashboardCards.map((card, index) => (
              <Link
                key={index}
                to={card.link}
                className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{card.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                  </div>
                  <div className={`p-3 rounded-full ${card.bgColor}`}>
                    <card.icon className={`w-6 h-6 ${card.color}`} />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Sections d'activité récente */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Utilisateurs récents */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Utilisateurs récents</h3>
              </div>
              <div className="p-6">
                {dashboardData?.recentUsers?.length > 0 ? (
                  <div className="space-y-4">
                    {dashboardData.recentUsers.slice(0, 5).map((user, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-gray-600">
                              {user.name?.charAt(0)?.toUpperCase() || 'U'}
                            </span>
                          </div>
                          <div className="ml-3">
                            <p className="text-sm font-medium text-gray-900">{user.name}</p>
                            <p className="text-sm text-gray-500">{user.email}</p>
                          </div>
                        </div>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          user.role === 'admin' ? 'bg-red-100 text-red-800' :
                          user.role === 'seller' ? 'bg-blue-100 text-blue-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {user.role}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">Aucun utilisateur récent</p>
                )}
              </div>
            </div>

            {/* Produits récents */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Produits récents</h3>
              </div>
              <div className="p-6">
                {dashboardData?.recentProducts?.length > 0 ? (
                  <div className="space-y-4">
                    {dashboardData.recentProducts.slice(0, 5).map((product, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                            <FiPackage className="w-4 h-4 text-gray-600" />
                          </div>
                          <div className="ml-3">
                            <p className="text-sm font-medium text-gray-900">{product.name}</p>
                            <p className="text-sm text-gray-500">{formatPrice(product.price)}</p>
                          </div>
                        </div>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          product.status === 'approved' ? 'bg-green-100 text-green-800' :
                          product.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {product.status}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">Aucun produit récent</p>
                )}
              </div>
            </div>
          </div>

          {/* Commandes récentes */}
          <div className="mt-6 bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Commandes récentes</h3>
            </div>
            <div className="p-6">
              {dashboardData?.recentOrders?.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Commande
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Client
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Montant
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Statut
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {dashboardData.recentOrders.slice(0, 10).map((order, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            #{order.orderNumber || order._id?.slice(-8)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {order.customer?.name || 'N/A'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {formatPrice(order.totalAmount || 0)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              order.status === 'completed' ? 'bg-green-100 text-green-800' :
                              order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-gray-500">Aucune commande récente</p>
              )}
            </div>
          </div>

          {/* Nouvelles sections dynamiques */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top vendeurs */}
            {dashboardData?.topSellers && dashboardData.topSellers.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Top vendeurs</h3>
                <div className="space-y-3">
                  {dashboardData.topSellers.map((seller, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-semibold text-green-600">#{index + 1}</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{seller.sellerName}</p>
                          <p className="text-xs text-gray-500">{seller.sellerEmail}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-green-600">
                          {formatPrice(seller.totalSales)}
                        </p>
                        <p className="text-xs text-gray-500">{seller.totalOrders} commandes</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Top produits */}
            {dashboardData?.topProducts && dashboardData.topProducts.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Produits populaires</h3>
                <div className="space-y-3">
                  {dashboardData.topProducts.map((product, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-semibold text-blue-600">#{index + 1}</span>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{product.productName}</p>
                          <p className="text-xs text-gray-500">{product.totalSold} vendus</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-blue-600">
                          {formatPrice(product.totalRevenue)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Statistiques détaillées */}
          {dashboardData && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Répartition par statut</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Utilisateurs par rôle */}
                {dashboardData.usersByRole && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Utilisateurs par rôle</h4>
                    <div className="space-y-2">
                      {dashboardData.usersByRole.map((role, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 capitalize">{role._id}</span>
                          <span className="text-sm font-semibold text-gray-900">{role.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Produits par statut */}
                {dashboardData.productsByStatus && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Produits par statut</h4>
                    <div className="space-y-2">
                      {dashboardData.productsByStatus.map((status, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 capitalize">{status._id}</span>
                          <span className="text-sm font-semibold text-gray-900">{status.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Commandes par statut */}
                {dashboardData.ordersByStatus && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Commandes par statut</h4>
                    <div className="space-y-2">
                      {dashboardData.ordersByStatus.map((status, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-sm text-gray-600 capitalize">{status._id}</span>
                          <span className="text-sm font-semibold text-gray-900">{status.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;