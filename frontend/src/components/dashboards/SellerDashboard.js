
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPackage, FiPlus, FiShoppingBag, FiDollarSign, FiList, FiAlertTriangle } from 'react-icons/fi';
import api from '../../services/api';

// Sous-composant pour les cartes de statistiques
const StatCard = ({ icon, title, value, bgColor, iconColor }) => (
  <div className={`bg-white p-5 rounded-lg shadow-md border-l-4 ${bgColor}`}>
    <div className="flex items-center">
      <div className={`p-3 rounded-full ${iconColor} bg-opacity-20 mr-4`}>
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  </div>
);

const SellerDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const response = await api.get('/users/seller/dashboard');
        if (response.data.success) {
          setData(response.data.data);
        } else {
          throw new Error(response.data.message || 'Erreur lors de la récupération des données');
        }
      } catch (err) {
        setError(err.message);
        console.error("Erreur API:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF' }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <h1 className="text-2xl font-bold text-gray-800">Espace Vendeur</h1>
          <p className="text-gray-500">Gérez vos produits et suivez vos ventes.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading && <p className="text-center text-gray-500">Chargement de votre tableau de bord...</p>}
        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md mb-6">
            <div className="flex items-center">
              <FiAlertTriangle className="h-6 w-6 mr-3" />
              <p><strong>Erreur :</strong> {error}</p>
            </div>
          </div>
        )}

        {data && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard 
              icon={<FiDollarSign className="h-6 w-6" />} 
              title="Revenus Totaux" 
              value={formatCurrency(data.revenue)}
              bgColor="border-green-500"
              iconColor="text-green-600"
            />
            <StatCard 
              icon={<FiShoppingBag className="h-6 w-6" />} 
              title="Commandes en Attente" 
              value={data.orders.pending}
              bgColor="border-yellow-500"
              iconColor="text-yellow-600"
            />
            <StatCard 
              icon={<FiPackage className="h-6 w-6" />} 
              title="Produits Actifs" 
              value={data.products.available}
              bgColor="border-blue-500"
              iconColor="text-blue-600"
            />
            <StatCard 
              icon={<FiList className="h-6 w-6" />} 
              title="Total Produits" 
              value={data.products.total}
              bgColor="border-purple-500"
              iconColor="text-purple-600"
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Commandes Récentes</h3>
            <div className="overflow-x-auto">
              {loading ? (
                <p>Chargement...</p>
              ) : data && data.recentOrders.length > 0 ? (
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {data.recentOrders.map(order => (
                      <tr key={order._id}>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700">{order.user?.firstName || 'N/A'}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm"><span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800`}>{order.status}</span></td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-800">{formatCurrency(order.totalAmount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="text-sm text-gray-500">Aucune commande récente.</p>
              )}
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Gestion Rapide</h3>
            <div className="space-y-4">
              <Link to="/seller/products/add" className="flex items-center p-4 bg-green-100 text-green-800 rounded-lg hover:bg-green-200">
                <FiPlus className="h-5 w-5 mr-3" />
                <span className="font-medium">Ajouter un Produit</span>
              </Link>
              <Link to="/seller/products" className="flex items-center p-4 bg-blue-100 text-blue-800 rounded-lg hover:bg-blue-200">
                <FiPackage className="h-5 w-5 mr-3" />
                <span className="font-medium">Gérer mes Produits</span>
              </Link>
              <Link to="/seller/orders" className="flex items-center p-4 bg-yellow-100 text-yellow-800 rounded-lg hover:bg-yellow-200">
                <FiShoppingBag className="h-5 w-5 mr-3" />
                <span className="font-medium">Voir mes Commandes</span>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SellerDashboard;
