import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { FiHome, FiChevronRight } from 'react-icons/fi';

const Breadcrumbs = () => {
  const location = useLocation();
  
  // Fonction pour générer les breadcrumbs basés sur le pathname
  const generateBreadcrumbs = () => {
    const pathSegments = location.pathname.split('/').filter(segment => segment !== '');
    const breadcrumbs = [
      { name: 'Accueil', href: '/', icon: FiHome }
    ];

    let currentPath = '';
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      
      // Mapping des segments vers des noms lisibles
      const segmentNames = {
        'admin': 'Administration',
        'seller': 'Vendeur',
        'buyer': 'Acheteur',
        'dashboard': 'Tableau de bord',
        'products': 'Produits',
        'orders': 'Commandes',
        'users': 'Utilisateurs',
        'analytics': 'Analyses',
        'security': 'Sécurité',
        'settings': 'Paramètres',
        'support': 'Support',
        'profile': 'Profil',
        'login': 'Connexion',
        'register': 'Inscription'
      };

      const name = segmentNames[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);
      
      breadcrumbs.push({
        name,
        href: currentPath,
        current: index === pathSegments.length - 1
      });
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  return (
    <nav className="flex" aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2">
        {breadcrumbs.map((breadcrumb, index) => (
          <li key={breadcrumb.href} className="flex items-center">
            {index > 0 && (
              <FiChevronRight className="w-4 h-4 text-gray-400 mx-2" />
            )}
            
            {breadcrumb.current ? (
              <span className="text-sm font-medium text-gray-900 flex items-center">
                {breadcrumb.icon && <breadcrumb.icon className="w-4 h-4 mr-1" />}
                {breadcrumb.name}
              </span>
            ) : (
              <Link
                to={breadcrumb.href}
                className="text-sm text-gray-500 hover:text-gray-700 flex items-center transition-colors"
              >
                {breadcrumb.icon && <breadcrumb.icon className="w-4 h-4 mr-1" />}
                {breadcrumb.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;






