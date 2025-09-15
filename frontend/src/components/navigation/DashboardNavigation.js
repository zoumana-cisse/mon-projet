import React from 'react';
import { useNavigate } from 'react-router-dom';

const DashboardNavigation = ({ user, navigationItems, activeSection, setActiveSection, userType = 'seller' }) => {
  const navigate = useNavigate();

  // Fonction pour gérer la navigation
  const handleNavigation = (item) => {
    // Si c'est un lien externe, naviguer directement
    if (item.link && item.link.startsWith('/')) {
      navigate(item.link);
      return;
    }
    
    // Sinon, changer la section active
    setActiveSection(item.id);
  };

  // Déterminer la couleur du thème selon le type d'utilisateur
  const getThemeColor = () => {
    switch (userType) {
      case 'admin':
        return {
          primary: 'red',
          primaryBg: 'bg-red-50',
          primaryBorder: 'border-red-600',
          primaryText: 'text-red-600',
          avatarGradient: 'from-red-500 to-orange-600'
        };
      case 'seller':
        return {
          primary: 'blue',
          primaryBg: 'bg-blue-50',
          primaryBorder: 'border-blue-600',
          primaryText: 'text-blue-600',
          avatarGradient: 'from-blue-500 to-purple-600'
        };
      default:
        return {
          primary: 'green',
          primaryBg: 'bg-green-50',
          primaryBorder: 'border-green-600',
          primaryText: 'text-green-600',
          avatarGradient: 'from-green-500 to-teal-600'
        };
    }
  };

  const theme = getThemeColor();

  return (
    <div className="w-64 bg-white shadow-lg border-r border-gray-200">
      {/* User Profile Section */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 bg-gradient-to-br ${theme.avatarGradient} rounded-full flex items-center justify-center`}>
            <span className="text-white font-semibold text-sm">
              {user?.firstName?.[0]}{user?.lastName?.[0]}
            </span>
          </div>
          <div>
            <p className="font-semibold text-gray-900">{user?.firstName} {user?.lastName}</p>
            <p className="text-sm text-gray-500 capitalize">{userType === 'admin' ? 'Administrateur' : 'Vendeur'}</p>
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="mt-6">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => handleNavigation(item)}
              className={`w-full flex items-center px-6 py-3 text-left hover:bg-gray-50 transition-colors ${
                isActive ? `${theme.primaryBg} border-r-2 ${theme.primaryBorder}` : ''
              }`}
            >
              <Icon className={`w-5 h-5 mr-3 ${isActive ? theme.primaryText : item.color}`} />
              <span className={`font-medium ${isActive ? theme.primaryText : 'text-gray-700'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default DashboardNavigation;
