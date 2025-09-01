import React from 'react';
import { useQuery } from 'react-query';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { toast } from 'react-hot-toast';
import { 
  FiPackage, 
  FiDollarSign, 
  FiTrendingUp, 
  FiShoppingBag,
  FiPlus,
  FiEye,
  FiEdit3,
  FiBarChart2
} from 'react-icons/fi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import userService from '../../services/userService';

const SellerDashboardPage = () => {
  const { user } = useSelector(state => state.auth);

  const { data: dashboardData, isLoading, error } = useQuery(
    'sellerDashboard',
    userService.getSellerDashboard,
    {
      staleTime: 5 * 60 * 1000, // 5 minutes
      onError: (error) => {
        toast.error('Erreur lors du chargement du tableau de bord');
      }
    }
  );

  if (isLoading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Erreur de chargement
          </h2>
          <p className="text-gray-600 mb-4">
            Impossible de charger les données du tableau de bord
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  const { products, orders, revenue, topProducts, recentOrders } = dashboardData?.data || {};

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF'
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Tableau de bord vendeur
              </h1>
              <p className="mt-2 text-gray-600">
                Bienvenue, {user?.firstName} ! Gérez vos produits et suivez vos ventes
              </p>
            </div>
            <div className="flex space-x-3">
              <Link
                to="/seller/products/add"
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                <FiPlus className="inline h-4 w-4 mr-2" />
                Ajouter un produit
              </Link>
              <Link
                to="/seller/products"
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
              >
                Mes produits
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <FiPackage className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Total Produits</p>
                <p className="text-2xl font-bold text-gray-900">
                  {products?.total || 0}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <FiShoppingBag className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Commandes</p>
                <p className="text-2xl font-bold text-gray-900">
                  {orders?.total || 0}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <FiTrendingUp className="h-8 w-8 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">En traitement</p>
                <p className="text-2xl font-bold text-gray-900">
                  {orders?.processing || 0}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <FiDollarSign className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">Chiffre d'affaires</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatPrice(revenue || 0)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Orders */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">
                  Commandes récentes
                </h3>
                <Link
                  to="/seller/orders"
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
                            <FiShoppingBag className="h-6 w-6 text-gray-500" />
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            Commande #{order._id.slice(-8)}
                          </p>
                          <p className="text-sm text-gray-500">
                            {order.user?.firstName} {order.user?.lastName}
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
                        <span className="text-sm font-medium text-gray-900">
                          {formatPrice(order.totalAmount)}
                        </span>
                        <Link
                          to={`/seller/orders/${order._id}`}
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
                  <FiShoppingBag className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">
                    Aucune commande
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Vous n'avez pas encore reçu de commandes.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Top Products */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">
                  Produits les plus vendus
                </h3>
                <Link
                  to="/seller/products"
                  className="text-sm text-green-600 hover:text-green-700"
                >
                  Gérer
                </Link>
              </div>
            </div>
            <div className="p-6">
              {topProducts && topProducts.length > 0 ? (
                <div className="space-y-4">
                  {topProducts.slice(0, 5).map((product) => (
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
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          {product.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {product.totalSold} vendus
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Link
                          to={`/seller/products/${product._id}/edit`}
                          className="text-blue-600 hover:text-blue-700"
                        >
                          <FiEdit3 className="h-4 w-4" />
                        </Link>
                        <Link
                          to={`/products/${product._id}`}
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
                    Aucun produit
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Commencez par ajouter vos premiers produits.
                  </p>
                  <div className="mt-4">
                    <Link
                      to="/seller/products/add"
                      className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
                    >
                      <FiPlus className="h-4 w-4 mr-2" />
                      Ajouter un produit
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white rounded-lg shadow-sm border">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">
              Actions rapides
            </h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                to="/seller/products/add"
                className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <FiPlus className="h-6 w-6 text-green-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Ajouter un produit
                  </p>
                  <p className="text-sm text-gray-500">
                    Créer un nouveau produit
                  </p>
                </div>
              </Link>

              <Link
                to="/seller/orders"
                className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <FiShoppingBag className="h-6 w-6 text-blue-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Gérer les commandes
                  </p>
                  <p className="text-sm text-gray-500">
                    Voir et traiter les commandes
                  </p>
                </div>
              </Link>

              <Link
                to="/seller/products"
                className="flex items-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <FiBarChart2 className="h-6 w-6 text-yellow-600 mr-3" />
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    Mes produits
                  </p>
                  <p className="text-sm text-gray-500">
                    Gérer votre catalogue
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

export default SellerDashboardPage; 