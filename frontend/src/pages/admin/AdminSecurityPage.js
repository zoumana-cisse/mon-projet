import React, { useState } from 'react';
import { useQuery } from 'react-query';
import { toast } from 'react-hot-toast';
import { 
  FiShield, FiAlertTriangle, FiUserX, FiUser, FiEye, FiLock, FiActivity,
  FiClock, FiMapPin, FiGlobe, FiDatabase, FiSettings, FiRefreshCw,
  FiCheckCircle, FiXCircle, FiInfo
} from 'react-icons/fi';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import adminService from '../../services/adminService';

const AdminSecurityPage = () => {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [refreshKey, setRefreshKey] = useState(0);

  // Récupérer les données de sécurité
  const { data: securityData, isLoading, error } = useQuery(
    ['adminSecurity', refreshKey],
    () => adminService.getSecurityData(),
    {
      refetchInterval: 60000, // Rafraîchir toutes les minutes
      onError: (error) => {
        console.error('Erreur lors du chargement des données de sécurité:', error);
        toast.error('Erreur lors du chargement des données de sécurité');
      }
    }
  );

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
    toast.success('Données de sécurité actualisées');
  };

  const handleSuspendUser = (userId) => {
    toast.success('Utilisateur suspendu');
  };

  const handleBanUser = (userId) => {
    toast.success('Utilisateur banni');
  };

  const handleUnblockIP = (ip) => {
    toast.success('IP débloquée');
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">Erreur lors du chargement des données de sécurité</p>
        </div>
      </div>
    );
  }

  const data = securityData?.data || {};
  const stats = data.stats || {};

  return (
    <div className="p-6 space-y-6">
      {/* En-tête */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Sécurité</h1>
          <p className="text-gray-600">Surveillance et gestion de la sécurité de la plateforme</p>
        </div>
        
        <button
          onClick={handleRefresh}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <FiRefreshCw className="w-4 h-4" />
          Actualiser
        </button>
      </div>

      {/* Onglets */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'overview', label: 'Vue d\'ensemble', icon: FiShield },
            { id: 'users', label: 'Utilisateurs', icon: FiUser },
            { id: 'activity', label: 'Activité', icon: FiActivity },
            { id: 'alerts', label: 'Alertes', icon: FiAlertTriangle },
            { id: 'settings', label: 'Paramètres', icon: FiSettings }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id)}
              className={`${
                selectedTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Contenu des onglets */}
      {selectedTab === 'overview' && (
        <div className="space-y-6">
          {/* Statistiques de sécurité */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Utilisateurs actifs</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.activeUsers || 0}</p>
                </div>
                <div className="p-3 bg-green-100 rounded-full">
                  <FiUser className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Utilisateurs suspendus</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.suspendedUsers || 0}</p>
                </div>
                <div className="p-3 bg-yellow-100 rounded-full">
                  <FiUserX className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Tentatives échouées</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.failedLogins || 0}</p>
                </div>
                <div className="p-3 bg-red-100 rounded-full">
                  <FiLock className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Alertes de sécurité</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.securityAlerts || 0}</p>
                </div>
                <div className="p-3 bg-orange-100 rounded-full">
                  <FiAlertTriangle className="w-6 h-6 text-orange-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Activité récente */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Activité récente</h3>
            </div>
            <div className="p-6">
              {data.recentActivity?.length > 0 ? (
                <div className="space-y-4">
                  {data.recentActivity.slice(0, 5).map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <div className={`p-2 rounded-full ${
                          activity.type === 'suspicious_login' ? 'bg-red-100' :
                          activity.type === 'multiple_failed_attempts' ? 'bg-yellow-100' :
                          'bg-blue-100'
                        }`}>
                          {activity.type === 'suspicious_login' ? (
                            <FiAlertTriangle className="w-4 h-4 text-red-600" />
                          ) : activity.type === 'multiple_failed_attempts' ? (
                            <FiLock className="w-4 h-4 text-yellow-600" />
                          ) : (
                            <FiUser className="w-4 h-4 text-blue-600" />
                          )}
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-900">
                            {activity.user}
                          </p>
                          <p className="text-sm text-gray-500">
                            {activity.location} • {activity.ip}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">
                          {new Date(activity.timestamp).toLocaleString()}
                        </p>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          activity.status === 'blocked' ? 'bg-red-100 text-red-800' :
                          activity.status === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {activity.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">Aucune activité récente</p>
              )}
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'users' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Gestion des utilisateurs</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <FiUser className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Utilisateurs actifs</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.activeUsers || 0}</p>
                </div>
                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <FiUserX className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Utilisateurs suspendus</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.suspendedUsers || 0}</p>
                </div>
                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <FiXCircle className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Utilisateurs bannis</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.bannedUsers || 0}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'activity' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Journal d'activité</h3>
            </div>
            <div className="p-6">
              <p className="text-gray-500">Journal d'activité détaillé en cours de développement...</p>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'alerts' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Alertes de sécurité</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {data.securityAlerts?.length > 0 ? (
                  data.securityAlerts.map((alert) => (
                    <div key={alert.id} className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg">
                      <div className="flex items-center">
                        <FiAlertTriangle className="w-5 h-5 text-red-600 mr-3" />
                        <div>
                          <p className="text-sm font-medium text-red-900">{alert.title}</p>
                          <p className="text-sm text-red-700">{alert.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-red-600">
                          {new Date(alert.timestamp).toLocaleString()}
                        </p>
                        <button className="text-sm text-red-600 hover:text-red-800">
                          Marquer comme lu
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">Aucune alerte de sécurité</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedTab === 'settings' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Paramètres de sécurité</h3>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Durée de session (minutes)
                  </label>
                  <input
                    type="number"
                    defaultValue="60"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre maximum de tentatives de connexion
                  </label>
                  <input
                    type="number"
                    defaultValue="5"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="flex items-center">
                    <input type="checkbox" defaultChecked className="mr-2" />
                    <span className="text-sm text-gray-700">Activer la détection d'intrusion</span>
                  </label>
                </div>
                <div>
                  <label className="flex items-center">
                    <input type="checkbox" defaultChecked className="mr-2" />
                    <span className="text-sm text-gray-700">Activer les notifications de sécurité</span>
                  </label>
                </div>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Sauvegarder les paramètres
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminSecurityPage;