import React from 'react';
import { useQuery } from 'react-query';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { 
  FiShoppingBag, 
  FiPackage, 
  FiCheckCircle,
  FiDollarSign,
  FiTrendingUp,
  FiHeart,
  FiEye
} from 'react-icons/fi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import userService from '../../services/userService';

const DashboardPage = () => {
  const { user } = useSelector(state => state.auth);

  const { data: dashboardData, isLoading } = useQuery(
    'userDashboard',
    userService.getDashboard,
    {
      staleTime: 5 * 60 * 1000, // 5 minutes
      onError: (error) => {
        console.log('Erreur dashboard:', error);
        // Ne pas afficher d'erreur, utiliser des données par défaut
      },
      retry: false
    }
  );

  // Données par défaut si erreur ou pas de données
  const defaultData = {
    orders: { total: 0, pending: 0, completed: 0 },
    totalSpent: 0,
    recentOrders: [],
    favoriteProducts: []
  };

  const { orders, totalSpent, recentOrders, favoriteProducts } = dashboardData?.data || defaultData;

  if (isLoading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Tableau de bord
              </h1>
              <p className="mt-2 text-gray-600">
                Bienvenue, {user?.firstName} ! Voici un aperçu de vos activités
              </p>
            </div>
            <div className="flex space-x-3">
              <Link
                to="/products"
                className="btn-africa px-4 py-2"
              >
                Parcourir les produits
              </Link>
              <Link
                to="/orders"
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
              >
                Mes commandes
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card-modern hover-lift p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <FiShoppingBag className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Commandes</p>
                <p className="text-2xl font-bold text-gray-900">
                  {orders?.total || 0}
                </p>
              </div>
            </div>
          </div>

          <div className="card-modern hover-lift p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <FiPackage className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">En attente</p>
                <p className="text-2xl font-bold text-gray-900">
                  {orders?.pending || 0}
                </p>
              </div>
            </div>
          </div>

          <div className="card-modern hover-lift p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <FiCheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Livrées</p>
                <p className="text-2xl font-bold text-gray-900">
                  {orders?.completed || 0}
                </p>
              </div>
            </div>
          </div>

          <div className="card-modern hover-lift p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <FiDollarSign className="h-8 w-8 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total dépensé</p>
                <p className="text-2xl font-bold text-gray-900">
                  {new Intl.NumberFormat('fr-FR', {
                    style: 'currency',
                    currency: 'XOF'
                  }).format(totalSpent || 0)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Orders */}
          <div className="card-modern">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">
                  Commandes récentes
                </h3>
                <Link
                  to="/orders"
                  className="text-sm text-green-600 hover:text-green-700"
                >
                  Voir toutes
                </Link>
              </div>
            </div>
            <div className="p-6">
              {recentOrders && recentOrders.length > 0 ? (
                <div className="space-y-4">
                  {recentOrders.slice(0, 5).map((order) => (
                    <div
                      key={order._id}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                            <FiPackage className="h-6 w-6 text-gray-500" />
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            Commande #{order._id.slice(-8)}
                          </p>
                          <p className="text-sm text-gray-500">
                            {new Date(order.createdAt).toLocaleDateString('fr-FR')}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                          order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                          order.status === 'confirmed' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {order.status === 'delivered' ? 'Livrée' :
                           order.status === 'shipped' ? 'Expédiée' :
                           order.status === 'confirmed' ? 'Confirmée' :
                           order.status === 'pending' ? 'En attente' :
                           order.status}
                        </span>
                        <Link
                          to={`/orders/${order._id}`}
                          className="text-green-600 hover:text-green-700"
                        >
                          <FiEye className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <FiPackage className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">
                    Aucune commande
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Vous n'avez pas encore passé de commande.
                  </p>
                  <div className="mt-6">
                    <Link
                      to="/products"
                      className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
                    >
                      Parcourir les produits
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Favorite Products */}
          <div className="card-modern">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">
                  Produits favoris
                </h3>
                <Link
                  to="/products"
                  className="text-sm text-green-600 hover:text-green-700"
                >
                  Parcourir
                </Link>
              </div>
            </div>
            <div className="p-6">
              {favoriteProducts && favoriteProducts.length > 0 ? (
                <div className="space-y-4">
                  {favoriteProducts.slice(0, 5).map((product) => (
                    <div
                      key={product._id}
                      className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
                    >
                      <div className="flex-shrink-0">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {product.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          Acheté {product.count} fois
                        </p>
                      </div>
                      <Link
                        to={`/products/${product._id}`}
                        className="text-green-600 hover:text-green-700"
                      >
                        <FiEye className="h-4 w-4" />
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <FiHeart className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">
                    Aucun produit favori
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Commencez à acheter pour voir vos produits favoris ici.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 card-modern">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">
              Actions rapides
            </h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                to="/products"
                className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <FiShoppingBag className="h-6 w-6 text-green-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Parcourir les produits
                  </p>
                  <p className="text-sm text-gray-500">
                    Découvrir de nouveaux produits
                  </p>
                </div>
              </Link>

              <Link
                to="/orders"
                className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <FiPackage className="h-6 w-6 text-blue-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Mes commandes
                  </p>
                  <p className="text-sm text-gray-500">
                    Suivre vos commandes
                  </p>
                </div>
              </Link>

              <Link
                to="/profile"
                className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <FiTrendingUp className="h-6 w-6 text-yellow-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Mon profil
                  </p>
                  <p className="text-sm text-gray-500">
                    Gérer vos informations
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage; 