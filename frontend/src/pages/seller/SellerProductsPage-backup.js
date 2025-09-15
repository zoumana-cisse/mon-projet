import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { useQuery } from 'react-query';
import { 
  FiPlus, 
  FiEdit3, 
  FiTrash2, 
  FiEye, 
  FiSearch, 
  FiPackage,
  FiCheckCircle,
  FiXCircle,
  FiTrendingUp
} from 'react-icons/fi';
import productService from '../../services/productService';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const SellerProductsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);

  // Récupérer les produits du vendeur depuis l'API
  const { data: productsData, isLoading, error, refetch } = useQuery(
    'sellerProducts',
    () => productService.getSellerProducts(),
    {
      staleTime: 5 * 60 * 1000,
    }
  );

  // Debug: afficher les données reçues
  console.log('🔍 SellerProductsPage - productsData:', productsData);
  console.log('🔍 SellerProductsPage - isLoading:', isLoading);
  console.log('🔍 SellerProductsPage - error:', error);

  const products = productsData?.data || [];
  const pagination = productsData?.pagination;

  const handleDeleteProduct = async (productId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      try {
        await productService.deleteProduct(productId);
        toast.success('Produit supprimé avec succès');
        refetch();
      } catch (error) {
        toast.error('Erreur lors de la suppression du produit');
      }
    }
  };

  const handleToggleStatus = async (productId, currentStatus) => {
    try {
      await productService.toggleProductStatus(productId, currentStatus);
      toast.success('Statut mis à jour avec succès');
      refetch();
    } catch (error) {
      toast.error('Erreur lors de la mise à jour du statut');
    }
  };

  const handleUpdateStock = async (productId, newStock) => {
    try {
      await productService.updateStock(productId, newStock);
      toast.success('Stock mis à jour avec succès');
      refetch();
    } catch (error) {
      toast.error('Erreur lors de la mise à jour du stock');
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF'
    }).format(price);
  };

  const getStatusBadge = (product) => {
    if (product.status !== 'active') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
          <FiXCircle className="h-3 w-3 mr-1" />
          Inactif
        </span>
      );
    }
    if (product.stock === 0) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
          Rupture de stock
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
        <FiCheckCircle className="h-3 w-3 mr-1" />
        Disponible
      </span>
    );
  };



  if (isLoading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Erreur de chargement</h2>
          <p className="text-gray-600 mb-4">Impossible de charger vos produits</p>
          <button
            onClick={() => refetch()}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Mes Produits
              </h1>
              <p className="mt-2 text-gray-600">
                Gérez votre catalogue de produits
              </p>
            </div>
            <Link
              to="/seller/products/add"
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
            >
              <FiPlus className="inline h-4 w-4 mr-2" />
              Ajouter un produit
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiSearch className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Rechercher un produit..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
              >
                <option value="">Tous les statuts</option>
                <option value="available">Disponible</option>
                <option value="unavailable">Indisponible</option>
                <option value="out_of_stock">Rupture de stock</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">
                {products.length} produit{products.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product._id} className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">
                {/* Product Image */}
                <div className="relative">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="absolute top-2 right-2">
                    {getStatusBadge(product)}
                  </div>
                  {product.featured && (
                    <div className="absolute top-2 left-2">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        En vedette
                      </span>
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                      {product.name}
                    </h3>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Prix:</span>
                      <span className="font-semibold text-gray-900">
                        {formatPrice(product.price)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Stock:</span>
                      <span className={`font-medium ${
                        product.stock > 10 ? 'text-green-600' :
                        product.stock > 0 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        {product.stock} {product.unit}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Catégorie:</span>
                      <span className="text-gray-900 capitalize">
                        {product.category}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Vues:</span>
                      <span className="text-gray-900">
                        {product.views || 0}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 border-t border-gray-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Link
                          to={`/seller/products/${product._id}/edit`}
                          className="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md"
                          title="Modifier"
                        >
                          <FiEdit3 className="h-4 w-4" />
                        </Link>
                        <Link
                          to={`/products/${product._id}`}
                          className="p-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-md"
                          title="Voir"
                        >
                          <FiEye className="h-4 w-4" />
                        </Link>
                        <Link
                          to={`/seller/products/${product._id}/stats`}
                          className="p-2 text-purple-600 hover:text-purple-700 hover:bg-purple-50 rounded-md"
                          title="Statistiques"
                        >
                          <FiTrendingUp className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => handleDeleteProduct(product._id)}
                          className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md"
                          title="Supprimer"
                        >
                          <FiTrash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleToggleStatus(product._id, product.status)}
                        className={`flex-1 px-3 py-2 text-xs font-medium rounded-md ${
                          product.status === 'active'
                            ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                            : 'bg-green-100 text-green-800 hover:bg-green-200'
                        }`}
                      >
                        {product.status === 'active' ? 'Désactiver' : 'Activer'}
                      </button>
                      <button
                        onClick={() => {
                          const newStock = prompt('Nouveau stock:', product.stock);
                          if (newStock !== null && !isNaN(newStock)) {
                            handleUpdateStock(product._id, parseInt(newStock));
                          }
                        }}
                        className="flex-1 px-3 py-2 text-xs font-medium rounded-md bg-blue-100 text-blue-800 hover:bg-blue-200"
                      >
                        Ajuster stock
                      </button>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-xs text-gray-500">
                        Créé le {new Date(product.createdAt).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <FiPackage className="mx-auto h-16 w-16 text-gray-400" />
            <h3 className="mt-4 text-lg font-medium text-gray-900">
              Aucun produit trouvé
            </h3>
            <p className="mt-2 text-gray-600">
              {searchTerm || statusFilter ? 'Aucun produit ne correspond à vos critères.' : 'Vous n\'avez pas encore ajouté de produits.'}
            </p>
            <div className="mt-6">
              <Link
                to="/seller/products/add"
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
              >
                <FiPlus className="h-4 w-4 mr-2" />
                Ajouter votre premier produit
              </Link>
            </div>
          </div>
        )}

        {/* Pagination */}
        {pagination && pagination.pages > 1 && (
          <div className="mt-8 flex items-center justify-center">
            <nav className="flex items-center space-x-2">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page <= 1}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Précédent
              </button>
              
              {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={`px-3 py-2 border rounded-md text-sm font-medium ${
                    pageNum === page
                      ? 'bg-green-600 text-white border-green-600'
                      : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50'
                  }`}
                >
                  {pageNum}
                </button>
              ))}
              
              <button
                onClick={() => setPage(page + 1)}
                disabled={page >= pagination.pages}
                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Suivant
              </button>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerProductsPage;     </div>
  );
};

export default SellerProductsPage; 

import React, { useState } from 'react';

import { Link } from 'react-router-dom';

import { toast } from 'react-hot-toast';

import { useQuery } from 'react-query';

import { 

  FiPlus, 

  FiEdit3, 

  FiTrash2, 

  FiEye, 

  FiSearch, 

  FiPackage,

  FiCheckCircle,

  FiXCircle,

  FiTrendingUp

} from 'react-icons/fi';

import productService from '../../services/productService';

import LoadingSpinner from '../../components/common/LoadingSpinner';



const SellerProductsPage = () => {

  const [searchTerm, setSearchTerm] = useState('');

  const [statusFilter, setStatusFilter] = useState('');

  const [page, setPage] = useState(1);



  // Récupérer les produits du vendeur depuis l'API

  const { data: productsData, isLoading, error, refetch } = useQuery(

    'sellerProducts',

    () => productService.getSellerProducts(),

    {

      staleTime: 5 * 60 * 1000,

    }

  );



  const products = productsData?.data?.data || [];

  const pagination = productsData?.data?.pagination;



  const handleDeleteProduct = async (productId) => {

    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {

      try {

        await productService.deleteProduct(productId);

        toast.success('Produit supprimé avec succès');

        refetch();

      } catch (error) {

        toast.error('Erreur lors de la suppression du produit');

      }

    }

  };



  const handleToggleStatus = async (productId, currentStatus) => {

    try {

      await productService.toggleProductStatus(productId, currentStatus);

      toast.success('Statut mis à jour avec succès');

      refetch();

    } catch (error) {

      toast.error('Erreur lors de la mise à jour du statut');

    }

  };



  const handleUpdateStock = async (productId, newStock) => {

    try {

      await productService.updateStock(productId, newStock);

      toast.success('Stock mis à jour avec succès');

      refetch();

    } catch (error) {

      toast.error('Erreur lors de la mise à jour du stock');

    }

  };



  const formatPrice = (price) => {

    return new Intl.NumberFormat('fr-FR', {

      style: 'currency',

      currency: 'XOF'

    }).format(price);

  };



  const getStatusBadge = (product) => {

    if (product.status !== 'active') {

      return (

        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">

          <FiXCircle className="h-3 w-3 mr-1" />

          Inactif

        </span>

      );

    }

    if (product.stock === 0) {

      return (

        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">

          Rupture de stock

        </span>

      );

    }

    return (

      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">

        <FiCheckCircle className="h-3 w-3 mr-1" />

        Disponible

      </span>

    );

  };







  if (isLoading) return <LoadingSpinner />;



  if (error) {

    return (

      <div className="min-h-screen bg-gray-50 flex items-center justify-center">

        <div className="text-center">

          <h2 className="text-2xl font-bold text-gray-900 mb-4">Erreur de chargement</h2>

          <p className="text-gray-600 mb-4">Impossible de charger vos produits</p>

          <button

            onClick={() => refetch()}

            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"

          >

            Réessayer

          </button>

        </div>

      </div>

    );

  }



  return (

    <div className="min-h-screen bg-gray-50">

      {/* Header */}

      <div className="bg-white shadow-sm border-b">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

          <div className="flex items-center justify-between">

            <div>

              <h1 className="text-3xl font-bold text-gray-900">

                Mes Produits

              </h1>

              <p className="mt-2 text-gray-600">

                Gérez votre catalogue de produits

              </p>

            </div>

            <Link

              to="/seller/products/add"

              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"

            >

              <FiPlus className="inline h-4 w-4 mr-2" />

              Ajouter un produit

            </Link>

          </div>

        </div>

      </div>



      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Filters */}

        <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">

            <div className="flex items-center space-x-4">

              <div className="relative">

                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">

                  <FiSearch className="h-5 w-5 text-gray-400" />

                </div>

                <input

                  type="text"

                  placeholder="Rechercher un produit..."

                  value={searchTerm}

                  onChange={(e) => setSearchTerm(e.target.value)}

                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm"

                />

              </div>

              <select

                value={statusFilter}

                onChange={(e) => setStatusFilter(e.target.value)}

                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"

              >

                <option value="">Tous les statuts</option>

                <option value="available">Disponible</option>

                <option value="unavailable">Indisponible</option>

                <option value="out_of_stock">Rupture de stock</option>

              </select>

            </div>

            <div className="flex items-center space-x-2">

              <span className="text-sm text-gray-500">

                {products.length} produit{products.length !== 1 ? 's' : ''}

              </span>

            </div>

          </div>

        </div>



        {/* Products Grid */}

        {products.length > 0 ? (

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {products.map((product) => (

              <div key={product._id} className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">

                {/* Product Image */}

                <div className="relative">

                  <img

                    src={product.images[0]}

                    alt={product.name}

                    className="w-full h-48 object-cover rounded-t-lg"

                  />

                  <div className="absolute top-2 right-2">

                    {getStatusBadge(product)}

                  </div>

                  {product.featured && (

                    <div className="absolute top-2 left-2">

                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">

                        En vedette

                      </span>

                    </div>

                  )}

                </div>



                {/* Product Info */}

                <div className="p-4">

                  <div className="flex items-start justify-between mb-2">

                    <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">

                      {product.name}

                    </h3>

                  </div>

                  
                  
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">

                    {product.description}

                  </p>



                  <div className="space-y-2 mb-4">

                    <div className="flex items-center justify-between text-sm">

                      <span className="text-gray-500">Prix:</span>

                      <span className="font-semibold text-gray-900">

                        {formatPrice(product.price)}

                      </span>

                    </div>

                    <div className="flex items-center justify-between text-sm">

                      <span className="text-gray-500">Stock:</span>

                      <span className={`font-medium ${

                        product.stock > 10 ? 'text-green-600' :

                        product.stock > 0 ? 'text-yellow-600' : 'text-red-600'

                      }`}>

                        {product.stock} {product.unit}

                      </span>

                    </div>

                    <div className="flex items-center justify-between text-sm">

                      <span className="text-gray-500">Catégorie:</span>

                      <span className="text-gray-900 capitalize">

                        {product.category}

                      </span>

                    </div>

                    <div className="flex items-center justify-between text-sm">

                      <span className="text-gray-500">Vues:</span>

                      <span className="text-gray-900">

                        {product.views || 0}

                      </span>

                    </div>

                  </div>



                  {/* Action Buttons */}

                  <div className="pt-4 border-t border-gray-200 space-y-3">

                    <div className="flex items-center justify-between">

                      <div className="flex items-center space-x-2">

                        <Link

                          to={`/seller/products/${product._id}/edit`}

                          className="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md"

                          title="Modifier"

                        >

                          <FiEdit3 className="h-4 w-4" />

                        </Link>

                        <Link

                          to={`/products/${product._id}`}

                          className="p-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-md"

                          title="Voir"

                        >

                          <FiEye className="h-4 w-4" />

                        </Link>

                        <Link

                          to={`/seller/products/${product._id}/stats`}

                          className="p-2 text-purple-600 hover:text-purple-700 hover:bg-purple-50 rounded-md"

                          title="Statistiques"

                        >

                          <FiTrendingUp className="h-4 w-4" />

                        </Link>

                        <button

                          onClick={() => handleDeleteProduct(product._id)}

                          className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md"

                          title="Supprimer"

                        >

                          <FiTrash2 className="h-4 w-4" />

                        </button>

                      </div>

                    </div>

                    
                    
                    <div className="flex space-x-2">

                      <button

                        onClick={() => handleToggleStatus(product._id, product.status)}

                        className={`flex-1 px-3 py-2 text-xs font-medium rounded-md ${

                          product.status === 'active'

                            ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'

                            : 'bg-green-100 text-green-800 hover:bg-green-200'

                        }`}

                      >

                        {product.status === 'active' ? 'Désactiver' : 'Activer'}

                      </button>

                      <button

                        onClick={() => {

                          const newStock = prompt('Nouveau stock:', product.stock);

                          if (newStock !== null && !isNaN(newStock)) {

                            handleUpdateStock(product._id, parseInt(newStock));

                          }

                        }}

                        className="flex-1 px-3 py-2 text-xs font-medium rounded-md bg-blue-100 text-blue-800 hover:bg-blue-200"

                      >

                        Ajuster stock

                      </button>

                    </div>

                    
                    
                    <div className="text-center">

                      <p className="text-xs text-gray-500">

                        Créé le {new Date(product.createdAt).toLocaleDateString('fr-FR')}

                      </p>

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="text-center py-12">

            <FiPackage className="mx-auto h-16 w-16 text-gray-400" />

            <h3 className="mt-4 text-lg font-medium text-gray-900">

              Aucun produit trouvé

            </h3>

            <p className="mt-2 text-gray-600">

              {searchTerm || statusFilter ? 'Aucun produit ne correspond à vos critères.' : 'Vous n\'avez pas encore ajouté de produits.'}

            </p>

            <div className="mt-6">

              <Link

                to="/seller/products/add"

                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"

              >

                <FiPlus className="h-4 w-4 mr-2" />

                Ajouter votre premier produit

              </Link>

            </div>

          </div>

        )}



        {/* Pagination */}

        {pagination && pagination.pages > 1 && (

          <div className="mt-8 flex items-center justify-center">

            <nav className="flex items-center space-x-2">

              <button

                onClick={() => setPage(page - 1)}

                disabled={page <= 1}

                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"

              >

                Précédent

              </button>

              
              
              {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((pageNum) => (

                <button

                  key={pageNum}

                  onClick={() => setPage(pageNum)}

                  className={`px-3 py-2 border rounded-md text-sm font-medium ${

                    pageNum === page

                      ? 'bg-green-600 text-white border-green-600'

                      : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50'

                  }`}

                >

                  {pageNum}

                </button>

              ))}

              
              
              <button

                onClick={() => setPage(page + 1)}

                disabled={page >= pagination.pages}

                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"

              >

                Suivant

              </button>

            </nav>

          </div>

        )}

      </div>

    </div>

  );

};

                    alt={product.name}

                    className="w-full h-48 object-cover rounded-t-lg"

                  />

                  <div className="absolute top-2 right-2">

                    {getStatusBadge(product)}

                  </div>

                  {product.featured && (

                    <div className="absolute top-2 left-2">

                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">

                        En vedette

                      </span>

                    </div>

                  )}

                </div>



                {/* Product Info */}

                <div className="p-4">

                  <div className="flex items-start justify-between mb-2">

                    <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">

                      {product.name}

                    </h3>

                  </div>

                  

                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">

                    {product.description}

                  </p>



                  <div className="space-y-2 mb-4">

                    <div className="flex items-center justify-between text-sm">

                      <span className="text-gray-500">Prix:</span>

                      <span className="font-semibold text-gray-900">

                        {formatPrice(product.price)}

                      </span>

                    </div>

                    <div className="flex items-center justify-between text-sm">

                      <span className="text-gray-500">Stock:</span>

                      <span className={`font-medium ${

                        product.stock > 10 ? 'text-green-600' :

                        product.stock > 0 ? 'text-yellow-600' : 'text-red-600'

                      }`}>

                        {product.stock} {product.unit}

                      </span>

                    </div>

                    <div className="flex items-center justify-between text-sm">

                      <span className="text-gray-500">Catégorie:</span>

                      <span className="text-gray-900 capitalize">

                        {product.category}

                      </span>

                    </div>

                    <div className="flex items-center justify-between text-sm">

                      <span className="text-gray-500">Vues:</span>

                      <span className="text-gray-900">

                        {product.views || 0}

                      </span>

                    </div>

                  </div>



                  {/* Action Buttons */}

                  <div className="pt-4 border-t border-gray-200 space-y-3">

                    <div className="flex items-center justify-between">

                      <div className="flex items-center space-x-2">

                        <Link

                          to={`/seller/products/${product._id}/edit`}

                          className="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-md"

                          title="Modifier"

                        >

                          <FiEdit3 className="h-4 w-4" />

                        </Link>

                        <Link

                          to={`/products/${product._id}`}

                          className="p-2 text-green-600 hover:text-green-700 hover:bg-green-50 rounded-md"

                          title="Voir"

                        >

                          <FiEye className="h-4 w-4" />

                        </Link>

                        <Link

                          to={`/seller/products/${product._id}/stats`}

                          className="p-2 text-purple-600 hover:text-purple-700 hover:bg-purple-50 rounded-md"

                          title="Statistiques"

                        >

                          <FiTrendingUp className="h-4 w-4" />

                        </Link>

                        <button

                          onClick={() => handleDeleteProduct(product._id)}

                          className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-md"

                          title="Supprimer"

                        >

                          <FiTrash2 className="h-4 w-4" />

                        </button>

                      </div>

                    </div>

                    

                    <div className="flex space-x-2">

                      <button

                        onClick={() => handleToggleStatus(product._id, product.status)}

                        className={`flex-1 px-3 py-2 text-xs font-medium rounded-md ${

                          product.status === 'active'

                            ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'

                            : 'bg-green-100 text-green-800 hover:bg-green-200'

                        }`}

                      >

                        {product.status === 'active' ? 'Désactiver' : 'Activer'}

                      </button>

                      <button

                        onClick={() => {

                          const newStock = prompt('Nouveau stock:', product.stock);

                          if (newStock !== null && !isNaN(newStock)) {

                            handleUpdateStock(product._id, parseInt(newStock));

                          }

                        }}

                        className="flex-1 px-3 py-2 text-xs font-medium rounded-md bg-blue-100 text-blue-800 hover:bg-blue-200"

                      >

                        Ajuster stock

                      </button>

                    </div>

                    

                    <div className="text-center">

                      <p className="text-xs text-gray-500">

                        Créé le {new Date(product.createdAt).toLocaleDateString('fr-FR')}

                      </p>

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="text-center py-12">

            <FiPackage className="mx-auto h-16 w-16 text-gray-400" />

            <h3 className="mt-4 text-lg font-medium text-gray-900">

              Aucun produit trouvé

            </h3>

            <p className="mt-2 text-gray-600">

              {searchTerm || statusFilter ? 'Aucun produit ne correspond à vos critères.' : 'Vous n\'avez pas encore ajouté de produits.'}

            </p>

            <div className="mt-6">

              <Link

                to="/seller/products/add"

                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"

              >

                <FiPlus className="h-4 w-4 mr-2" />

                Ajouter votre premier produit

              </Link>

            </div>

          </div>

        )}



        {/* Pagination */}

        {pagination && pagination.pages > 1 && (

          <div className="mt-8 flex items-center justify-center">

            <nav className="flex items-center space-x-2">

              <button

                onClick={() => setPage(page - 1)}

                disabled={page <= 1}

                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"

              >

                Précédent

              </button>

              

              {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((pageNum) => (

                <button

                  key={pageNum}

                  onClick={() => setPage(pageNum)}

                  className={`px-3 py-2 border rounded-md text-sm font-medium ${

                    pageNum === page

                      ? 'bg-green-600 text-white border-green-600'

                      : 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50'

                  }`}

                >

                  {pageNum}

                </button>

              ))}

              

              <button

                onClick={() => setPage(page + 1)}

                disabled={page >= pagination.pages}

                className="px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"

              >

                Suivant

              </button>

            </nav>

          </div>

        )}

      </div>

    </div>

  );

};



export default SellerProductsPage; 