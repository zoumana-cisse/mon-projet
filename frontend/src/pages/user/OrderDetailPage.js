import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { toast } from 'react-hot-toast';
import { 
  FiPackage, 
  FiTruck, 
  FiCheckCircle, 
  FiClock, 
  FiArrowLeft,
  FiCalendar,
  FiDollarSign,
  FiMapPin,
  FiPhone,
  FiMail,
  FiUser
} from 'react-icons/fi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import orderService from '../../services/orderService';

const OrderDetailPage = () => {
  const { id } = useParams();
  const [isLoading, setIsLoading] = useState(false);

  const { data: orderData, isLoading: orderLoading, error } = useQuery(
    ['orderDetail', id],
    () => orderService.getOrderById(id),
    {
      staleTime: 5 * 60 * 1000, // 5 minutes
      onError: (error) => {
        toast.error('Erreur lors du chargement de la commande');
      }
    }
  );

  const order = orderData?.data;

  const getStatusInfo = (status) => {
    const statusConfig = {
      pending: {
        label: 'En attente',
        color: 'bg-yellow-100 text-yellow-800',
        icon: FiClock,
        description: 'Votre commande est en attente de confirmation'
      },
      confirmed: {
        label: 'Confirmée',
        color: 'bg-blue-100 text-blue-800',
        icon: FiCheckCircle,
        description: 'Votre commande a été confirmée par le vendeur'
      },
      processing: {
        label: 'En traitement',
        color: 'bg-purple-100 text-purple-800',
        icon: FiPackage,
        description: 'Votre commande est en cours de préparation'
      },
      shipped: {
        label: 'Expédiée',
        color: 'bg-indigo-100 text-indigo-800',
        icon: FiTruck,
        description: 'Votre commande a été expédiée'
      },
      delivered: {
        label: 'Livrée',
        color: 'bg-green-100 text-green-800',
        icon: FiCheckCircle,
        description: 'Votre commande a été livrée'
      },
      cancelled: {
        label: 'Annulée',
        color: 'bg-red-100 text-red-800',
        icon: FiClock,
        description: 'Votre commande a été annulée'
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

  if (orderLoading) return <LoadingSpinner />;

  if (error || !order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Commande non trouvée
          </h2>
          <p className="text-gray-600 mb-4">
            La commande demandée n'existe pas ou vous n'y avez pas accès
          </p>
          <Link
            to="/orders"
            className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            <FiArrowLeft className="mr-2 h-4 w-4" />
            Retour aux commandes
          </Link>
        </div>
      </div>
    );
  }

  const statusInfo = getStatusInfo(order.status);
  const StatusIcon = statusInfo.icon;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link
                to="/orders"
                className="text-gray-600 hover:text-gray-900"
              >
                <FiArrowLeft className="h-6 w-6" />
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Commande #{order._id.slice(-8)}
                </h1>
                <p className="mt-2 text-gray-600">
                  Passée le {formatDate(order.createdAt)}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <StatusIcon className="h-5 w-5 text-gray-500" />
              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusInfo.color}`}>
                {statusInfo.label}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Status */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Statut de la commande
              </h3>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${statusInfo.color}`}>
                    <StatusIcon className="h-6 w-6" />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-medium text-gray-900">
                    {statusInfo.label}
                  </h4>
                  <p className="text-gray-600 mt-1">
                    {statusInfo.description}
                  </p>
                  {order.trackingNumber && (
                    <div className="mt-3 p-3 bg-gray-50 rounded-md">
                      <p className="text-sm text-gray-600">
                        <strong>Numéro de suivi:</strong> {order.trackingNumber}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  Articles commandés
                </h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h4 className="text-lg font-medium text-gray-900">
                          {item.product.name}
                        </h4>
                        <p className="text-sm text-gray-500">
                          Quantité: {item.quantity} | Prix unitaire: {formatPrice(item.price)}
                        </p>
                        {item.product.specifications && (
                          <p className="text-sm text-gray-500 mt-1">
                            {item.product.specifications.weight && `Poids: ${item.product.specifications.weight}`}
                            {item.product.specifications.grade && ` | Grade: ${item.product.specifications.grade}`}
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold text-gray-900">
                          {formatPrice(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Payment Information */}
            {order.paymentStatus && (
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Informations de paiement
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Méthode de paiement</p>
                    <p className="text-lg font-medium text-gray-900">
                      {order.paymentMethod === 'cinetpay' ? 'CinetPay' :
                       order.paymentMethod === 'paypal' ? 'PayPal' :
                       order.paymentMethod === 'bank_transfer' ? 'Virement bancaire' :
                       order.paymentMethod}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Statut du paiement</p>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium ${
                      order.paymentStatus === 'paid' ? 'bg-green-100 text-green-800' :
                      order.paymentStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {order.paymentStatus === 'paid' ? 'Payé' :
                       order.paymentStatus === 'pending' ? 'En attente' :
                       'Échoué'}
                    </span>
                  </div>
                  {order.paymentDetails && (
                    <div className="md:col-span-2">
                      <p className="text-sm text-gray-500">Détails du paiement</p>
                      <div className="mt-2 p-3 bg-gray-50 rounded-md">
                        <pre className="text-sm text-gray-700">
                          {JSON.stringify(order.paymentDetails, null, 2)}
                        </pre>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Résumé de la commande
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Sous-total</span>
                  <span className="font-medium">{formatPrice(order.totalAmount)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Frais de livraison</span>
                  <span className="font-medium">À calculer</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-semibold">
                    <span>Total</span>
                    <span>{formatPrice(order.totalAmount)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Seller Information */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Informations vendeur
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <FiUser className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {order.seller?.firstName} {order.seller?.lastName}
                    </p>
                    {order.seller?.company && (
                      <p className="text-sm text-gray-500">{order.seller.company}</p>
                    )}
                  </div>
                </div>
                {order.seller?.email && (
                  <div className="flex items-center space-x-3">
                    <FiMail className="h-5 w-5 text-gray-400" />
                    <p className="text-sm text-gray-600">{order.seller.email}</p>
                  </div>
                )}
                {order.seller?.phone && (
                  <div className="flex items-center space-x-3">
                    <FiPhone className="h-5 w-5 text-gray-400" />
                    <p className="text-sm text-gray-600">{order.seller.phone}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Shipping Information */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Adresse de livraison
              </h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <FiMapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-900">
                      {order.shippingAddress?.street}
                    </p>
                    <p className="text-sm text-gray-600">
                      {order.shippingAddress?.city}, {order.shippingAddress?.country}
                    </p>
                    {order.shippingAddress?.postalCode && (
                      <p className="text-sm text-gray-600">
                        {order.shippingAddress.postalCode}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Order Timeline */}
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Historique de la commande
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <FiCheckCircle className="h-4 w-4 text-green-600" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      Commande créée
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>
                </div>
                
                {order.status !== 'pending' && (
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <FiCheckCircle className="h-4 w-4 text-blue-600" />
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Commande confirmée
                      </p>
                      <p className="text-xs text-gray-500">
                        Par le vendeur
                      </p>
                    </div>
                  </div>
                )}

                {order.status === 'shipped' || order.status === 'delivered' ? (
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                        <FiTruck className="h-4 w-4 text-indigo-600" />
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Commande expédiée
                      </p>
                      {order.trackingNumber && (
                        <p className="text-xs text-gray-500">
                          Numéro de suivi: {order.trackingNumber}
                        </p>
                      )}
                    </div>
                  </div>
                ) : null}

                {order.status === 'delivered' && (
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <FiCheckCircle className="h-4 w-4 text-green-600" />
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Commande livrée
                      </p>
                      <p className="text-xs text-gray-500">
                        Livraison terminée
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailPage; 