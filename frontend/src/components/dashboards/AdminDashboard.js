
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiUsers, FiPackage, FiShoppingBag, FiAlertTriangle, FiDollarSign } from 'react-icons/fi';
import api from '../../services/api';

// Sous-composant pour afficher une carte de statistique
const StatCard = ({ icon, title, value, period, bgColor, iconColor }) => (
  <div className={`bg-white p-6 rounded-lg shadow-md border-l-4 ${bgColor}`}>
    <div className="flex items-center">
      <div className={`p-3 rounded-full ${iconColor} bg-opacity-20 mr-4`}>
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
        {period && <p className="text-xs text-gray-400">{period}</p>}
      </div>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        // Utilise l'instance api pour faire la requête
        const response = await api.get('/admin/stats/detailed?period=month');
        if (response.data.success) {
          setStats(response.data.data);
        } else {
          throw new Error(response.data.message || 'Erreur lors de la récupération des statistiques');
        }
      } catch (err) {
        setError(err.message);
        console.error("Erreur API:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF' }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <h1 className="text-2xl font-bold text-gray-800">Tableau de Bord Administrateur</h1>
          <p className="text-gray-500">Vue d'ensemble des activités de la plateforme (30 derniers jours).</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading && <p className="text-center text-gray-500">Chargement des statistiques...</p>}
        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md">
            <div className="flex items-center">
              <FiAlertTriangle className="h-6 w-6 mr-3" />
              <div>
                <p className="font-bold">Erreur de chargement</p>
                <p>{error}</p>
              </div>
            </div>
          </div>
        )}

        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard 
              icon={<FiDollarSign className="h-6 w-6" />} 
              title="Chiffre d'affaires" 
              value={formatCurrency(stats.revenue)}
              period="Période sélectionnée"
              bgColor="border-green-500"
              iconColor="text-green-600"
            />
            <StatCard 
              icon={<FiShoppingBag className="h-6 w-6" />} 
              title="Nouvelles Commandes" 
              value={stats.newOrders}
              period="Période sélectionnée"
              bgColor="border-blue-500"
              iconColor="text-blue-600"
            />
            <StatCard 
              icon={<FiUsers className="h-6 w-6" />} 
              title="Nouveaux Utilisateurs" 
              value={stats.newUsers}
              period="Période sélectionnée"
              bgColor="border-purple-500"
              iconColor="text-purple-600"
            />
            <StatCard 
              icon={<FiPackage className="h-6 w-6" />} 
              title="Nouveaux Produits" 
              value={stats.newProducts}
              period="Période sélectionnée"
              bgColor="border-yellow-500"
              iconColor="text-yellow-600"
            />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link to="/admin/users" className="bg-white p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center mb-3">
              <FiUsers className="h-7 w-7 text-red-600 mr-4" />
              <h3 className="text-lg font-semibold text-gray-800">Gérer les Utilisateurs</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">Consulter, modifier, suspendre ou supprimer des comptes utilisateurs.</p>
            <div className="text-red-600 font-semibold text-sm">Accéder à la gestion →</div>
          </Link>

          <Link to="/admin/products" className="bg-white p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center mb-3">
              <FiPackage className="h-7 w-7 text-blue-600 mr-4" />
              <h3 className="text-lg font-semibold text-gray-800">Modérer les Produits</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">Approuver ou rejeter les nouveaux produits soumis par les vendeurs.</p>
            <div className="text-blue-600 font-semibold text-sm">Accéder à la modération →</div>
          </Link>

          <Link to="/admin/orders" className="bg-white p-6 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center mb-3">
              <FiShoppingBag className="h-7 w-7 text-green-600 mr-4" />
              <h3 className="text-lg font-semibold text-gray-800">Suivre les Commandes</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">Suivre l'état de toutes les commandes et gérer les litiges éventuels.</p>
            <div className="text-green-600 font-semibold text-sm">Accéder au suivi →</div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
