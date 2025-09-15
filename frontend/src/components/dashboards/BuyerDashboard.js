
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiClock, FiCheckCircle, FiDollarSign, FiAlertTriangle, FiSearch } from 'react-icons/fi';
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

const BuyerDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const response = await api.get('/users/dashboard');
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
          <h1 className="text-2xl font-bold text-gray-800">Mon Espace</h1>
          <p className="text-gray-500">Bienvenue ! Suivez vos commandes et découvrez de nouveaux produits.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading && <p className="text-center text-gray-500">Chargement de votre espace...</p>}
        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md mb-6">
            <div className="flex items-center">
              <FiAlertTriangle className="h-6 w-6 mr-3" />
              <p><strong>Erreur :</strong> {error}</p>
            </div>
          </div>
        )}

        {data && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatCard 
                icon={<FiShoppingCart className="h-6 w-6" />} 
                title="Commandes Totales" 
                value={data.orders.total}
                bgColor="border-blue-500"
                iconColor="text-blue-600"
              />
              <StatCard 
                icon={<FiClock className="h-6 w-6" />} 
                title="Commandes en Attente" 
                value={data.orders.pending}
                bgColor="border-yellow-500"
                iconColor="text-yellow-600"
              />
              <StatCard 
                icon={<FiCheckCircle className="h-6 w-6" />} 
                title="Commandes Terminées" 
                value={data.orders.completed}
                bgColor="border-green-500"
                iconColor="text-green-600"
              />
              <StatCard 
                icon={<FiDollarSign className="h-6 w-6" />} 
                title="Total Dépensé" 
                value={formatCurrency(data.totalSpent)}
                bgColor="border-purple-500"
                iconColor="text-purple-600"
              />
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Mes Commandes Récentes</h3>
              {data.recentOrders.length > 0 ? (
                <ul className="divide-y divide-gray-200">
                  {data.recentOrders.map(order => (
                    <li key={order._id} className="py-3 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-800">Commande #{order.orderNumber}</p>
                        <p className="text-xs text-gray-500">Vendeur : {order.seller?.company || 'N/A'}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold">{formatCurrency(order.totalAmount)}</p>
                        <p className="text-xs font-medium capitalize px-2 py-1 rounded-full bg-blue-100 text-blue-800">{order.status}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-500">Vous n'avez aucune commande récente.</p>
              )}
            </div>

            <div className="text-center">
              <Link to="/products" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700">
                <FiSearch className="-ml-1 mr-3 h-5 w-5" />
                Commencer mes achats
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default BuyerDashboard;
