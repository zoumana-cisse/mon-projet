import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiTrash2 } from 'react-icons/fi';
import { removeFromFavorites, clearFavorites } from '../redux/slices/favoritesSlice';
import { addToCart } from '../redux/slices/cartSlice';
import { toast } from 'react-hot-toast';

const FavoritesPage = () => {
  const dispatch = useDispatch();
  const favorites = useSelector(state => state.favorites.items);

  const handleRemoveFromFavorites = (productId) => {
    dispatch(removeFromFavorites(productId));
    toast.success('Produit retiré des favoris');
  };

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    toast.success('Produit ajouté au panier');
  };

  const handleClearFavorites = () => {
    if (window.confirm('Êtes-vous sûr de vouloir vider vos favoris ?')) {
      dispatch(clearFavorites());
      toast.success('Favoris vidés');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <FiHeart className="h-8 w-8 text-red-500" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Mes Favoris</h1>
              <p className="text-gray-600">{favorites.length} produit{favorites.length !== 1 ? 's' : ''} favori{favorites.length !== 1 ? 's' : ''}</p>
            </div>
          </div>
          {favorites.length > 0 && (
            <button
              onClick={handleClearFavorites}
              className="px-4 py-2 text-red-600 border border-red-300 rounded-lg hover:bg-red-50"
            >
              Vider les favoris
            </button>
          )}
        </div>

        {favorites.length === 0 ? (
          <div className="text-center py-16">
            <FiHeart className="mx-auto h-16 w-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">Aucun produit favori</h3>
            <p className="text-gray-600 mb-6">Ajoutez des produits à vos favoris pour les retrouver facilement</p>
            <Link
              to="/products"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Découvrir les produits
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((product) => (
              <div key={product._id} className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">
                <div className="relative">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <button
                    onClick={() => handleRemoveFromFavorites(product._id)}
                    className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-sm hover:bg-red-50"
                  >
                    <FiTrash2 className="h-4 w-4 text-red-500" />
                  </button>
                </div>
                
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-bold text-emerald-600">
                      {new Intl.NumberFormat('fr-FR', {
                        style: 'currency',
                        currency: 'XOF'
                      }).format(product.price)}
                    </span>
                    <span className="text-sm text-gray-500">{product.origin}</span>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Link
                      to={`/products/${product._id}`}
                      className="flex-1 px-3 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 text-center text-sm"
                    >
                      Voir détails
                    </Link>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 px-3 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 text-sm flex items-center justify-center"
                    >
                      <FiShoppingCart className="h-4 w-4 mr-1" />
                      Panier
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;