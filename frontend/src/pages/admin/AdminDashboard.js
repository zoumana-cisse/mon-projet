import React from 'react';
import { Link } from 'react-router-dom';
import { FiUsers, FiPackage, FiShoppingBag, FiBarChart, FiSettings, FiAlertTriangle } from 'react-icons/fi';

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Admin avec couleur rouge */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <span className="text-2xl">🔴</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold">Administration</h1>
              <p className="text-red-100">Panneau de contrôle système</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistiques Admin */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-red-500">
            <div className="flex items-center">
              <FiUsers className="h-8 w-8 text-red-600" />
              <div className="ml-4">
                <p className="text-sm text-gray-600">Total Utilisateurs</p>
                <p className="text-2xl font-bold text-gray-900">1,234</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
            <div className="flex items-center">
              <FiPackage className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm text-gray-600">Produits Actifs</p>
                <p className="text-2xl font-bold text-gray-900">567</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
            <div className="flex items-center">
              <FiShoppingBag className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm text-gray-600">Commandes</p>
                <p className="text-2xl font-bold text-gray-900">890</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-yellow-500">
            <div className="flex items-center">
              <FiAlertTriangle className="h-8 w-8 text-yellow-600" />
              <div className="ml-4">
                <p className="text-sm text-gray-600">Alertes</p>
                <p className="text-2xl font-bold text-gray-900">12</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions Admin */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link to="/admin/users" className="group">
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border-l-4 border-red-500">
              <div className="flex items-center mb-4">
                <FiUsers className="h-6 w-6 text-red-600 mr-3" />
                <h3 className="text-lg font-semibold text-gray-900">Gérer les Utilisateurs</h3>
              </div>
              <p className="text-gray-600 mb-4">Administrer tous les comptes utilisateurs</p>
              <div className="text-red-600 font-medium group-hover:text-red-700">
                Accéder au panneau →
              </div>
            </div>
          </Link>

          <Link to="/admin/products" className="group">
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border-l-4 border-blue-500">
              <div className="flex items-center mb-4">
                <FiPackage className="h-6 w-6 text-blue-600 mr-3" />
                <h3 className="text-lg font-semibold text-gray-900">Modérer les Produits</h3>
              </div>
              <p className="text-gray-600 mb-4">Approuver et gérer le catalogue</p>
              <div className="text-blue-600 font-medium group-hover:text-blue-700">
                Accéder au panneau →
              </div>
            </div>
          </Link>

          <Link to="/admin/orders" className="group">
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border-l-4 border-green-500">
              <div className="flex items-center mb-4">
                <FiShoppingBag className="h-6 w-6 text-green-600 mr-3" />
                <h3 className="text-lg font-semibold text-gray-900">Superviser les Commandes</h3>
              </div>
              <p className="text-gray-600 mb-4">Monitorer toutes les transactions</p>
              <div className="text-green-600 font-medium group-hover:text-green-700">
                Accéder au panneau →
              </div>
            </div>
          </Link>
        </div>

        {/* Activité récente */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Activité Récente</h3>
          <div className="space-y-4">
            <div className="flex items-center p-4 bg-gray-50 rounded-lg">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-4">
                <FiUsers className="h-5 w-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Nouvel utilisateur inscrit</p>
                <p className="text-xs text-gray-500">Mamadou Diallo - Vendeur</p>
              </div>
              <span className="text-xs text-gray-400">Il y a 2h</span>
            </div>
            
            <div className="flex items-center p-4 bg-gray-50 rounded-lg">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <FiPackage className="h-5 w-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Nouveau produit ajouté</p>
                <p className="text-xs text-gray-500">Riz Basmati Premium</p>
              </div>
              <span className="text-xs text-gray-400">Il y a 4h</span>
            </div>
            
            <div className="flex items-center p-4 bg-gray-50 rounded-lg">
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center mr-4">
                <FiShoppingBag className="h-5 w-5 text-yellow-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Nouvelle commande</p>
                <p className="text-xs text-gray-500">Commande #1234 - 2,500 FCFA</p>
              </div>
              <span className="text-xs text-gray-400">Il y a 6h</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;