import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { clearAuth } from '../../redux/slices/authSlice';
import { clearCart } from '../../redux/slices/cartSlice';
import { toast } from 'react-hot-toast';
import { clearOnlyAuthData } from '../../utils/persistentStorage';
import useSocket from '../../hooks/useSocket';
import notificationService from '../../services/notificationService';
import Breadcrumbs from '../navigation/Breadcrumbs';



// Icons
import { 
  FaShoppingCart, 
  FaUser, 
  FaBars, 
  FaTimes, 
  FaSearch,
  FaSignOutAlt,
  FaCog,
  FaStore,
  FaChartBar,
  FaComment,
  FaBell
} from 'react-icons/fa';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [unreadOrders, setUnreadOrders] = useState(0);
  const { onOrderNotification, offOrderNotification } = useSocket();
  
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  
  const { user, isAuthenticated } = useSelector(state => state.auth);
  const { items: cartItems } = useSelector(state => state.cart);
  
  // Fermer les menus quand on change de page
  useEffect(() => {
    setIsMenuOpen(false);
    setIsUserMenuOpen(false);
  }, [location]);

  // Calculer le nombre d'articles dans le panier
  const cartItemCount = cartItems?.reduce((total, item) => total + item.quantity, 0) || 0;

  // Vérifier les nouveaux messages et commandes
  useEffect(() => {
    if (!isAuthenticated || !user?.email) return;

    const checkNewMessages = () => {
      const allChats = JSON.parse(localStorage.getItem('chats') || '{}');
      let unreadCount = 0;

      Object.keys(allChats).forEach(chatId => {
        if (chatId.includes(user.email)) {
          const messages = allChats[chatId];
          const newMessages = messages.filter(m => 
            m.senderId !== user.email && !m.read
          );
          unreadCount += newMessages.length;
        }
      });

      // Notification si nouveau message
      if (unreadCount > unreadMessages && unreadMessages >= 0) {
        toast.success(`💬 Nouveau message reçu !`, {
          duration: 3000,
          position: 'top-right'
        });
      }

      setUnreadMessages(unreadCount);
    };

    const checkNewOrders = () => {
      const notifications = notificationService.getUserNotifications(user.email);
      const unreadNotifications = notifications.filter(n => !n.read);
      
      // Vérifier si les notifications sont activées
      const notificationsEnabled = JSON.parse(localStorage.getItem('notificationsEnabled') ?? 'true');
      
      // Afficher seulement les nouvelles notifications non lues et non affichées
      if (notificationsEnabled) {
        const newNotifications = unreadNotifications.filter(n => !n.displayed && !n.read);
        
        newNotifications.forEach(notification => {
          const icon = notification.icon || '🔔';
          const toastId = toast.success(`${icon} ${notification.message}`, {
            duration: 3000,
            position: 'top-right',
            style: {
              background: '#10B981',
              color: '#fff',
              padding: '12px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '14px'
            },
            iconTheme: {
              primary: '#fff',
              secondary: '#10B981'
            },
            onClick: () => toast.dismiss(toastId)
          });
          
          // Marquer comme affichée
          notification.displayed = true;
        });
      } else {
        // Marquer toutes comme affichées même si pas montrées
        unreadNotifications.forEach(notification => {
          notification.displayed = true;
        });
      }
      
      // Sauvegarder les notifications mises à jour
      if (unreadNotifications.length > 0) {
        const allNotifications = JSON.parse(localStorage.getItem('orderNotifications') || '[]');
        localStorage.setItem('orderNotifications', JSON.stringify(allNotifications));
      }
      
      setUnreadOrders(unreadNotifications.length);
    };

    checkNewMessages();
    checkNewOrders();
    
    const interval = setInterval(() => {
      checkNewMessages();
      checkNewOrders();
    }, 2000);
    
    return () => clearInterval(interval);
  }, [isAuthenticated, user?.email, unreadMessages]);

  // Écouter les notifications de commande
  useEffect(() => {
    if (!isAuthenticated || !user?.email) return;

    onOrderNotification((notification) => {
      console.log('📦 Notification commande reçue:', notification);
      
      toast.success(`📦 ${notification.message}`, {
        duration: 5000,
        position: 'top-right'
      });
      
      // Incrémenter le compteur de commandes non lues
      setUnreadOrders(prev => prev + 1);
    });

    return () => {
      offOrderNotification();
    };
  }, [isAuthenticated, user?.email, onOrderNotification, offOrderNotification]);

  // Gérer la déconnexion
  const handleLogout = () => {
    dispatch(clearAuth());
    dispatch(clearCart());
    
    // Vider seulement les données d'authentification, garder les messages
    clearOnlyAuthData();
    
    toast.success('Déconnexion réussie');
    navigate('/');
    window.location.reload();
  };

  // Gérer la recherche
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  // Navigation items
  const navItems = [
    { name: 'Accueil', path: '/' },
    { name: 'Produits', path: '/products' },
    { name: 'À propos', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];



  return (
    <>
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">🌍</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gray-900">Africa Export</span>
              <span className="text-xs text-gray-500 -mt-1">Trade Platform</span>
            </div>
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  location.pathname === item.path 
                    ? 'text-emerald-600' 
                    : 'text-gray-700 hover:text-emerald-600'
                }`}
              >
                {item.name}
                {location.pathname === item.path && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600 rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Rechercher des produits..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
            </form>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            {isAuthenticated && (
              <Link
                to="/notifications"
                className="relative p-2 text-gray-700 hover:text-blue-600 transition-colors duration-200"
              >
                <FaBell className="text-xl" />
              </Link>
            )}
            
            {/* Panier */}
            <Link
              to="/cart"
              className="relative p-2 text-gray-700 hover:text-blue-600 transition-colors duration-200"
            >
              <FaShoppingCart className="text-xl" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Link>

            {/* Menu utilisateur */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    user?.role === 'admin' ? 'bg-gradient-to-r from-red-500 to-red-600' :
                    user?.role === 'seller' ? 'bg-gradient-to-r from-green-500 to-green-600' :
                    'bg-gradient-to-r from-blue-500 to-blue-600'
                  }`}>
                    <span className="text-white text-sm font-medium">
                      {user?.firstName?.charAt(0) || user?.email?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <div className="hidden md:block text-left">
                    <div className="text-sm font-medium text-gray-700">
                      {user?.firstName || 'Utilisateur'}
                    </div>
                    <div className={`text-xs font-medium ${
                      user?.role === 'admin' ? 'text-red-600' :
                      user?.role === 'seller' ? 'text-green-600' :
                      'text-blue-600'
                    }`}>
                      {user?.role === 'admin' ? '🔴 Admin' :
                       user?.role === 'seller' ? '🟢 Vendeur' :
                       '🔵 Acheteur'}
                    </div>
                  </div>
                </button>

                {/* Dropdown menu basé sur les rôles */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <div className="px-4 py-2 border-b border-gray-200">
                      <p className="text-sm font-medium text-gray-900">
                        {user?.firstName} {user?.lastName}
                      </p>
                      <p className="text-xs text-gray-500">{user?.email}</p>
                      <p className={`text-xs font-medium ${
                        user?.role === 'admin' ? 'text-red-600' :
                        user?.role === 'seller' ? 'text-green-600' :
                        'text-blue-600'
                      }`}>
                        {user?.role === 'admin' ? '🔴 Administrateur' : 
                         user?.role === 'seller' ? '🟢 Vendeur' : 
                         '🔵 Acheteur'}
                      </p>
                    </div>
                    
                    <Link
                      to="/dashboard"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <FaUser className="mr-3" />
                      Tableau de bord
                    </Link>
                    
                    <Link
                      to="/profile"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <FaCog className="mr-3" />
                      Profil
                    </Link>
                    
                    <Link
                      to="/orders"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <FaChartBar className="mr-3" />
                      Mes commandes
                    </Link>
                    
                    <Link
                      to="/notifications"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 relative"
                      onClick={() => setUnreadOrders(0)}
                    >
                      <FaBell className="mr-3" />
                      Notifications
                      {unreadOrders > 0 && (
                        <span className="ml-auto bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                          {unreadOrders > 9 ? '9+' : unreadOrders}
                        </span>
                      )}
                    </Link>
                    
                    <Link
                      to="/messages"
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 relative"
                    >
                      <FaComment className="mr-3" />
                      Messages
                      {unreadMessages > 0 && (
                        <span className="ml-auto bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                          {unreadMessages > 9 ? '9+' : unreadMessages}
                        </span>
                      )}
                    </Link>
                    
                    {user?.role === 'seller' && (
                      <>
                        <Link
                          to="/seller"
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          <FaStore className="mr-3" />
                          Espace vendeur
                        </Link>
                        <Link
                          to="/seller/products"
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          <FaStore className="mr-3" />
                          Mes produits
                        </Link>
                      </>
                    )}
                    
                    {user?.role === 'admin' && (
                      <Link
                        to="/admin"
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        <FaChartBar className="mr-3" />
                        Administration
                      </Link>
                    )}
                    
                    <div className="border-t border-gray-200 mt-2 pt-2">
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        <FaSignOutAlt className="mr-3" />
                        Déconnexion
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors duration-200"
                >
                  Se connecter
                </Link>
                <Link
                  to="/register"
                  className="px-6 py-2 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 transition-colors duration-200 shadow-sm"
                >
                  Commencer
                </Link>
              </div>
            )}

            {/* Menu mobile */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-blue-600 transition-colors duration-200"
            >
              {isMenuOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4">
            {/* Search mobile */}
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Rechercher des produits..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
            </form>

            {/* Navigation mobile */}
            <nav className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`block px-4 py-2 rounded-lg transition-colors duration-200 ${
                    location.pathname === item.path
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}

                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Actions mobile pour utilisateurs non connectés */}
            {!isAuthenticated && (
              <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
                <Link
                  to="/login"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                >
                  Connexion
                </Link>
                <Link
                  to="/register"
                  className="block px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg text-center"
                >
                  Inscription
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
      </header>
      
      {/* Breadcrumbs - affichés seulement sur certaines pages */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <Breadcrumbs />
        </div>
      </div>
    </>
  );
};

export default Header;
