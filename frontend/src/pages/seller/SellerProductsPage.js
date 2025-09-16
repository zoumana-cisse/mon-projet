import React, { useState, useEffect } from 'react';
import { FiEdit, FiTrash2, FiEye, FiEyeOff, FiPlus, FiSearch } from 'react-icons/fi';
import productService from '../../services/productService';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import EditProductModal from '../../components/products/EditProductModal';
import { toast } from 'react-hot-toast';

const SellerProductsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Charger les produits
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await productService.getSellerProducts();
      setProducts(response.data || []);
    } catch (err) {
      setError('Erreur lors du chargement des produits');
      console.error('Erreur:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (productId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      try {
        await productService.deleteProduct(productId);
        toast.success('Produit supprimé avec succès');
        loadProducts(); // Recharger la liste
      } catch (error) {
        toast.error('Erreur lors de la suppression du produit');
        console.error('Erreur suppression:', error);
      }
    }
  };

  const handleToggleStatus = async (productId, currentStatus) => {
    try {
      await productService.toggleProductStatus(productId, currentStatus ? 'inactive' : 'active');
      toast.success('Statut du produit mis à jour');
      loadProducts(); // Recharger la liste
    } catch (error) {
      toast.error('Erreur lors de la mise à jour du statut');
      console.error('Erreur statut:', error);
    }
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setShowEditModal(true);
  };

  const handleProductUpdated = () => {
    loadProducts(); // Recharger la liste après modification
  };

  const handleCloseEditModal = () => {
    setShowEditModal(false);
    setSelectedProduct(null);
  };

  // Filtrer les produits
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'active' && product.isAvailable) ||
                         (filterStatus === 'inactive' && !product.isAvailable);
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500">{error}</p>
          <button
          onClick={loadProducts}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Réessayer
          </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Mes Produits</h1>
        
        {/* Barre de recherche et filtres */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Rechercher un produit..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
          
              <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">Tous les produits</option>
            <option value="active">Actifs</option>
            <option value="inactive">Inactifs</option>
              </select>
          
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FiPlus className="w-4 h-4" />
            Ajouter un produit
          </button>
          </div>
        </div>

      {/* Liste des produits */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Aucun produit trouvé</p>
          <button
            onClick={() => setShowAddModal(true)}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Créer votre premier produit
          </button>
        </div>
      ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div key={product._id} className="bg-white rounded-lg shadow-md overflow-hidden">
              {/* Image du produit */}
              <div className="h-48 bg-gray-200">
                {product.images && product.images.length > 0 ? (
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <span>Aucune image</span>
                    </div>
                  )}
                </div>

              {/* Contenu du produit */}
                <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                      {product.name}
                    </h3>
                <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                    {product.description}
                  </p>
                <p className="text-xl font-bold text-blue-600 mb-3">
                  {product.price} €
                </p>
                
                {/* Statut */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    product.isAvailable 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {product.isAvailable ? 'Actif' : 'Inactif'}
                      </span>
                  <span className="text-sm text-gray-500">
                    Stock: {product.stock} {product.unit || 'unité'}
                      </span>
                  </div>

                {/* Actions */}
                <div className="flex gap-2">
                        <button
                    onClick={() => handleToggleStatus(product._id, product.isAvailable)}
                    className={`flex-1 flex items-center justify-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      product.isAvailable
                        ? 'bg-red-100 text-red-700 hover:bg-red-200'
                        : 'bg-green-100 text-green-700 hover:bg-green-200'
                    }`}
                  >
                    {product.isAvailable ? (
                      <>
                        <FiEyeOff className="w-4 h-4" />
                        Désactiver
                      </>
                    ) : (
                      <>
                        <FiEye className="w-4 h-4" />
                        Activer
                      </>
                    )}
                        </button>
                    
                      <button
                    onClick={() => handleEditProduct(product)}
                    className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                  >
                    <FiEdit className="w-4 h-4" />
                      </button>
                  
                      <button
                    onClick={() => handleDelete(product._id)}
                    className="px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                  >
                    <FiTrash2 className="w-4 h-4" />
                      </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
      )}

      {/* Modal de modification */}
      {showEditModal && (
        <EditProductModal
          isOpen={showEditModal}
          onClose={handleCloseEditModal}
          product={selectedProduct}
          onProductUpdated={handleProductUpdated}
        />
      )}
    </div>
  );
};

export default SellerProductsPage; 
