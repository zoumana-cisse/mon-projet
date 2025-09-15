import React, { useState } from 'react';
import { useQuery } from 'react-query';
import { toast } from 'react-hot-toast';
import { 
  FiBarChart, FiTrendingUp, FiTrendingDown, FiUsers, FiShoppingBag,
  FiDollarSign, FiCalendar, FiDownload, FiRefreshCw, FiEye,
  FiArrowUpRight, FiArrowDownRight, FiActivity
} from 'react-icons/fi';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const AdminAnalyticsPage = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('revenue');
  const [refreshKey, setRefreshKey] = useState(0);

  // Simulation de données d'analytiques - dans un vrai projet, ceci viendrait de l'API
  const { data: analyticsData, isLoading, error } = useQuery(
    ['adminAnalytics', selectedPeriod, refreshKey],
    async () => {
      await new Promise(resolve => setTimeout(resolve, 1000));
      return {
        data: {
          // Métriques principales
          overview: {
            totalRevenue: 15750000,
            totalOrders: 1250,
            totalUsers: 3450,
            totalProducts: 890,
            revenueGrowth: 12.5,
            ordersGrowth: 8.3,
            usersGrowth: 15.7,
            productsGrowth: 6.2
          },
          
          // Données pour graphiques
          revenueData: [
            { name: 'Jan', revenue: 1200000, orders: 95 },
            { name: 'Fév', revenue: 1350000, orders: 110 },
            { name: 'Mar', revenue: 1180000, orders: 88 },
            { name: 'Avr', revenue: 1420000, orders: 125 },
            { name: 'Mai', revenue: 1580000, orders: 140 },
            { name: 'Jun', revenue: 1675000, orders: 155 },
            { name: 'Jul', revenue: 1520000, orders: 135 },
            { name: 'Aoû', revenue: 1780000, orders: 165 },
            { name: 'Sep', revenue: 1650000, orders: 150 },
            { name: 'Oct', revenue: 1890000, orders: 175 },
            { name: 'Nov', revenue: 2010000, orders: 185 },
            { name: 'Déc', revenue: 1575000, orders: 142 }
          ],
          
          // Données de conversion
          conversionData: [
            { name: 'Visiteurs', value: 10000, fill: '#8884d8' },
            { name: 'Inscriptions', value: 2500, fill: '#82ca9d' },
            { name: 'Commandes', value: 1250, fill: '#ffc658' },
            { name: 'Clients récurrents', value: 750, fill: '#ff7c7c' }
          ],
          
          // Top catégories
          topCategories: [
            { name: 'Électronique', revenue: 5200000, growth: 15.2 },
            { name: 'Mode', revenue: 3800000, growth: 8.7 },
            { name: 'Maison & Jardin', revenue: 2900000, growth: 12.1 },
            { name: 'Sport', revenue: 2100000, growth: 6.8 },
            { name: 'Livre', revenue: 1750000, growth: 4.3 }
          ]
        }
      };
    },
    {
      onError: (error) => {
        toast.error('Erreur lors du chargement des analytics');
        console.error('Analytics error:', error);
      }
    }
  );

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
    toast.success('Analytics actualisées');
  };

  const handleExport = () => {
    toast.success('Export des données en cours...');
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">Erreur lors du chargement des analytics</p>
        </div>
      </div>
    );
  }

  const data = analyticsData?.data;
  const overview = data?.overview || {};

  return (
    <div className="p-6 space-y-6">
      {/* En-tête */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600">Analyse des performances de la plateforme</p>
        </div>
        
        <div className="flex space-x-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="7d">7 derniers jours</option>
            <option value="30d">30 derniers jours</option>
            <option value="90d">3 derniers mois</option>
            <option value="1y">1 an</option>
          </select>
          
          <button
            onClick={handleRefresh}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <FiRefreshCw className="w-4 h-4" />
            Actualiser
          </button>
          
          <button
            onClick={handleExport}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
          >
            <FiDownload className="w-4 h-4" />
            Exporter
          </button>
        </div>
      </div>

      {/* Métriques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Chiffre d'affaires</p>
              <p className="text-2xl font-bold text-gray-900">
                {overview.totalRevenue?.toLocaleString()} FCFA
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <FiDollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <FiTrendingUp className="w-4 h-4 text-green-500" />
            <span className="ml-2 text-sm text-green-600 font-medium">
              +{overview.revenueGrowth}%
            </span>
            <span className="ml-2 text-sm text-gray-500">vs mois dernier</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Commandes</p>
              <p className="text-2xl font-bold text-gray-900">
                {overview.totalOrders?.toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <FiShoppingBag className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <FiTrendingUp className="w-4 h-4 text-green-500" />
            <span className="ml-2 text-sm text-green-600 font-medium">
              +{overview.ordersGrowth}%
            </span>
            <span className="ml-2 text-sm text-gray-500">vs mois dernier</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Utilisateurs</p>
              <p className="text-2xl font-bold text-gray-900">
                {overview.totalUsers?.toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <FiUsers className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <FiTrendingUp className="w-4 h-4 text-green-500" />
            <span className="ml-2 text-sm text-green-600 font-medium">
              +{overview.usersGrowth}%
            </span>
            <span className="ml-2 text-sm text-gray-500">vs mois dernier</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Produits</p>
              <p className="text-2xl font-bold text-gray-900">
                {overview.totalProducts?.toLocaleString()}
              </p>
            </div>
            <div className="p-3 bg-orange-100 rounded-full">
              <FiBarChart className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            <FiTrendingUp className="w-4 h-4 text-green-500" />
            <span className="ml-2 text-sm text-green-600 font-medium">
              +{overview.productsGrowth}%
            </span>
            <span className="ml-2 text-sm text-gray-500">vs mois dernier</span>
          </div>
        </div>
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Graphique de revenus */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Évolution des revenus</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data?.revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => [value.toLocaleString(), 'Revenus']} />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#3B82F6" 
                fill="#3B82F6" 
                fillOpacity={0.1}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Graphique des commandes */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Évolution des commandes</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data?.revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="orders" 
                stroke="#10B981" 
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Graphique en secteurs - Conversion */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Entonnoir de conversion</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data?.conversionData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {data?.conversionData?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          
          <div className="space-y-4">
            {data?.conversionData?.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div 
                    className="w-4 h-4 rounded-full mr-3"
                    style={{ backgroundColor: item.fill }}
                  />
                  <span className="text-gray-700">{item.name}</span>
                </div>
                <span className="font-semibold text-gray-900">{item.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top catégories */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top catégories par revenus</h3>
        <div className="space-y-4">
          {data?.topCategories?.map((category, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center">
                <span className="text-2xl font-bold text-gray-400 mr-4">#{index + 1}</span>
                <div>
                  <p className="font-semibold text-gray-900">{category.name}</p>
                  <p className="text-sm text-gray-600">{category.revenue.toLocaleString()} FCFA</p>
                </div>
              </div>
              <div className="flex items-center">
                <FiTrendingUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600 font-medium">+{category.growth}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminAnalyticsPage;