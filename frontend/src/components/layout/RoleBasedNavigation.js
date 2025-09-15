import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { 
  FiHome, FiPackage, FiShoppingBag, FiUsers, FiBarChart, 
  FiSettings, FiPlus, FiShoppingCart, FiHeart, FiUser 
} from 'react-icons/fi';

const RoleBasedNavigation = () => {
  const { user } = useSelector(state => state.auth);
  const location = useLocation();

  if (!user) return null;

  const getNavigationItems = () => {
    switch (user.role) {
      case 'admin':
        return [
          { name: 'Dashboard', path: '/admin', icon: FiBarChart, color: 'text-red-600' },
          { name: 'Utilisateurs', path: '/admin/users', icon: FiUsers, color: 'text-red-600' },
          { name: 'Produits', path: '/admin/products', icon: FiPackage, color: 'text-red-600' },
          { name: 'Commandes', path: '/admin/orders', icon: FiShoppingBag, color: 'text-red-600' },
          { name: 'Paramètres', path: '/admin/settings', icon: FiSettings, color: 'text-red-600' }
        ];
      
      case 'seller':
        return [
          { name: 'Dashboard', path: '/seller', icon: FiBarChart, color: 'text-green-600' },
          { name: 'Mes Produits', path: '/seller/products', icon: FiPackage, color: 'text-green-600' },
          { name: 'Ajouter Produit', path: '/seller/products/add', icon: FiPlus, color: 'text-green-600' },
          { name: 'Commandes', path: '/seller/orders', icon: FiShoppingBag, color: 'text-green-600' },
          { name: 'Messages', path: '/seller/messages', icon: FiUser, color: 'text-green-600' }
        ];
      
      default: // acheteur
        return [
          { name: 'Accueil', path: '/', icon: FiHome, color: 'text-blue-600' },
          { name: 'Produits', path: '/products', icon: FiPackage, color: 'text-blue-600' },
          { name: 'Mon Panier', path: '/cart', icon: FiShoppingCart, color: 'text-blue-600' },
          { name: 'Mes Commandes', path: '/orders', icon: FiShoppingBag, color: 'text-blue-600' },
          { name: 'Favoris', path: '/favorites', icon: FiHeart, color: 'text-blue-600' }
        ];
    }
  };

  const navigationItems = getNavigationItems();
  const roleColors = {
    admin: 'bg-red-50 border-red-200',
    seller: 'bg-green-50 border-green-200',
    user: 'bg-blue-50 border-blue-200'
  };

  return (
    <div className={`${roleColors[user.role]} border-b p-4`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center space-x-6 overflow-x-auto">
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  isActive 
                    ? `${item.color} bg-white shadow-sm font-medium` 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-white/50'
                }`}
              >
                <IconComponent className="h-4 w-4" />
                <span className="text-sm">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default RoleBasedNavigation;