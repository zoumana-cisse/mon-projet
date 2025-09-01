import React, { useState } from 'react';
import { useQuery } from 'react-query';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { 
  FiPackage, 
  FiTruck, 
  FiCheckCircle, 
  FiClock, 
  FiEye,
  FiCalendar
} from 'react-icons/fi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import orderService from '../../services/orderService';

const OrdersPage = () => {
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);

  const { data: ordersData, isLoading, error } = useQuery(
    ['userOrders', statusFilter, page],
    () => orderService.getUserOrders({ status: statusFilter, page }),
    {
      keepPreviousData: true,
      staleTime: 5 * 60 * 1000, // 5 minutes
      onError: (error) => {
        toast.error('Erreur lors du chargement des commandes');
      }
    }
  );

  const orders = ordersData?.data || [];
  const pagination = ordersData?.pagination;

  const getStatusInfo = (status) => {
    const statusConfig = {
      pending: {
        label: 'En attente',
        color: 'bg-yellow-100 text-yellow-800',
        icon: FiClock
      },
      confirmed: {
        label: 'Confirmée',
        color: 'bg-blue-100 text-blue-800',
        icon: FiCheckCircle
      },
      processing: {
        label: 'En traitement',
        color: 'bg-purple-100 text-purple-800',
        icon: FiPackage
      },
      shipped: {
        label: 'Expédiée',
        color: 'bg-indigo-100 text-indigo-800',
        icon: FiTruck
      },
      delivered: {
        label: 'Livrée',
        color: 'bg-green-100 text-green-800',
        icon: FiCheckCircle
      },
      cancelled: {
        label: 'Annulée',
        color: 'bg-red-100 text-red-800',
        icon: FiClock
      }
    };

    return statusConfig[status] || statusConfig.pending;
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF'
    }).format(price);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Erreur de chargement
          </h2>
          <p className="text-gray-600 mb-4">
            Impossible de charger vos commandes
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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Mes Commandes
              </h1>
              <p className="mt-2 text-gray-600">
                Suivez l'état de vos commandes et consultez votre historique
              </p>
            </div>
            <Link
              to="/products"
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
            >
              Nouvelle commande
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <div className="flex items-center space-x-4">
            <label className="text-sm font-medium text-gray-700">
              Filtrer par statut:
            </label>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
            >
              <option value="">Tous les statuts</option>
              <option value="pending">En attente</option>
              <option value="confirmed">Confirmée</option>
              <option value="processing">En traitement</option>
              <option value="shipped">Expédiée</option>
              <option value="delivered">Livrée</option>
              <option value="cancelled">Annulée</option>
            </select>
          </div>
        </div>

        {/* Orders List */}
        {orders.length > 0 ? (
          <div className="space-y-6">
            {orders.map((order) => {
              const statusInfo = getStatusInfo(order.status);
              const StatusIcon = statusInfo.icon;

              return (
                <div key={order._id} className="bg-white rounded-lg shadow-sm border">
                  {/* Order Header */}
                  <div className="px-6 py-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          <StatusIcon className="h-5 w-5 text-gray-500" />
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusInfo.color}`}>
                            {statusInfo.label}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">
                            Commande #{order._id.slice(-8)}
                          </p>
                          <p className="text-sm text-gray-500">
                            <FiCalendar className="inline h-4 w-4 mr-1" />
                            {formatDate(order.createdAt)}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold text-gray-900">
                          {formatPrice(order.totalAmount)}
                        </p>
                        <p className="text-sm text-gray-500">
                          {order.items.length} article{order.items.length !== 1 ? 's' : ''}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="px-6 py-4">
                    <div className="space-y-3">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex items-center space-x-4">
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h4 className="text-sm font-medium text-gray-900">
                              {item.product.name}
                            </h4>
                            <p className="text-sm text-gray-500">
                              Quantité: {item.quantity} | Prix: {formatPrice(item.price)}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-medium text-gray-900">
                              {formatPrice(item.price * item.quantity)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Order Details */}
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <h5 className="font-medium text-gray-900 mb-2">Vendeur</h5>
                          <p className="text-gray-600">
                            {order.seller?.firstName} {order.seller?.lastName}
                          </p>
                          {order.seller?.company && (
                            <p className="text-gray-500">{order.seller.company}</p>
                          )}
                        </div>
                        <div>
                          <h5 className="font-medium text-gray-900 mb-2">Adresse de livraison</h5>
                          <p className="text-gray-600">
                            {order.shippingAddress?.street}<br />
                            {order.shippingAddress?.city}, {order.shippingAddress?.country}
                          </p>
                        </div>
                      </div>

                      {/* Payment Info */}
                      {order.paymentStatus && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <div className="flex items-center justify-between">
                            <div>
                              <h5 className="font-medium text-gray-900">Paiement</h5>
                              <p className="text-sm text-gray-600">
                                {order.paymentMethod === 'cinetpay' ? 'CinetPay' :
                                 order.paymentMethod === 'paypal' ? 'PayPal' :
                                 order.paymentMethod === 'bank_transfer' ? 'Virement bancaire' :
                                 order.paymentMethod}
                              </p>
                            </div>
                            <div className="text-right">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                order.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' :
                                order.paymentStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-red-100 text-red-800'
                              }`}>
                                {order.paymentStatus === 'paid' ? 'Payé' :
                                 order.paymentStatus === 'pending' ? 'En attente' :
                                 'Échoué'}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Tracking Info */}
                      {order.trackingNumber && (
                        <div className="mt-4 pt-4 border-t border-gray-200">
                          <h5 className="font-medium text-gray-900 mb-2">Suivi de livraison</h5>
                          <p className="text-sm text-gray-600">
                            Numéro de suivi: {order.trackingNumber}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="flex items-center justify-between">
                        <Link
                          to={`/orders/${order._id}`}
                          className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                        >
                          <FiEye className="h-4 w-4 mr-2" />
                          Voir les détails
                        </Link>
                        {order.status === 'pending' && (
                          <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700">
                            Annuler la commande
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <FiPackage className="mx-auto h-16 w-16 text-gray-400" />
            <h3 className="mt-4 text-lg font-medium text-gray-900">
              Aucune commande trouvée
            </h3>
            <p className="mt-2 text-gray-600">
              {statusFilter ? 'Aucune commande avec ce statut.' : 'Vous n\'avez pas encore passé de commande.'}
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

        {/* Pagination */}
        {pagination && pagination.pages > 1 && (
          <div className="mt-8 flex items-center justify-center">
            <nav className="flex items-center space-x-2">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page <= 1}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Précédent
              </button>
              
              {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={`px-3 py-2 border rounded-md text-sm font-medium ${
                    pageNum === page
                      ? 'bg-green-600 text-white border-green-600'
                      : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50'
                  }`}
                >
                  {pageNum}
                </button>
              ))}
              
              <button
                onClick={() => setPage(page + 1)}
                disabled={page >= pagination.pages}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Suivant
              </button>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrdersPage; 