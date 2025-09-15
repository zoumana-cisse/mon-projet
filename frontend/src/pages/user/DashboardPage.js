import React from 'react';
import { useQuery } from 'react-query';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FiShoppingBag, FiPackage, FiCheckCircle, FiDollarSign, FiEye } from 'react-icons/fi';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import userService from '../../services/userService';

// Chart Component
const SpendingChart = () => {
  const { data: spendingData, isLoading } = useQuery('spendingByCategory', userService.getSpendingByCategory);

  if (isLoading) return <div className="h-80 flex items-center justify-center"><LoadingSpinner /></div>;

  const COLORS = ['#16a34a', '#f97316', '#3b82f6', '#f59e0b', '#8b5cf6'];

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="px-6 py-4 border-b"><h3 className="text-lg font-semibold text-gray-900">Dépenses par Catégorie</h3></div>
      <div className="p-6">
        {spendingData?.data?.data && spendingData.data.data.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={spendingData.data.data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                {spendingData.data.data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => new Intl.NumberFormat('fr-FR').format(value) + ' XOF'} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-center py-8"><p>Aucune dépense à afficher.</p></div>
        )}
      </div>
    </div>
  );
}

const DashboardPage = () => {
  const { user } = useSelector(state => state.auth);
  const { data: dashboardData, isLoading } = useQuery('userDashboard', userService.getDashboard);

  const { orders, totalSpent, recentOrders } = dashboardData?.data?.data || {};

  if (isLoading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Tableau de bord</h1>
        <p className="mb-8 text-gray-600">Bienvenue, {user?.firstName} ! Voici un aperçu de vos activités.</p>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border"><FiShoppingBag className="h-8 w-8 text-green-600" /><p className="text-sm mt-4 font-medium text-gray-500">Total Commandes</p><p className="text-2xl font-bold text-gray-900">{orders?.total || 0}</p></div>
            <div className="bg-white p-6 rounded-lg shadow-sm border"><FiPackage className="h-8 w-8 text-blue-600" /><p className="text-sm mt-4 font-medium text-gray-500">En attente</p><p className="text-2xl font-bold text-gray-900">{orders?.pending || 0}</p></div>
            <div className="bg-white p-6 rounded-lg shadow-sm border"><FiCheckCircle className="h-8 w-8 text-green-600" /><p className="text-sm mt-4 font-medium text-gray-500">Livrées</p><p className="text-2xl font-bold text-gray-900">{orders?.completed || 0}</p></div>
            <div className="bg-white p-6 rounded-lg shadow-sm border"><FiDollarSign className="h-8 w-8 text-yellow-600" /><p className="text-sm mt-4 font-medium text-gray-500">Total dépensé</p><p className="text-2xl font-bold text-gray-900">{new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF' }).format(totalSpent || 0)}</p></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Orders */}
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="px-6 py-4 border-b"><h3 className="text-lg font-semibold">Commandes récentes</h3></div>
            <div className="p-6">
              {recentOrders && recentOrders.length > 0 ? (
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order._id} className="flex items-center justify-between p-4 border rounded-lg">
                      <p>Commande #{order.orderNumber}</p>
                      <Link to={`/orders/${order._id}`} className="text-green-600"><FiEye /></Link>
                    </div>
                  ))}
                </div>
              ) : <p>Aucune commande récente.</p>}
            </div>
          </div>

          {/* Spending Chart */}
          <SpendingChart />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;