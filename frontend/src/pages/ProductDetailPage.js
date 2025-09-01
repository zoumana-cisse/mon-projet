import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from 'react-query';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-hot-toast';
import { FaStar, FaHeart, FaShare, FaTruck, FaShieldAlt, FaLeaf, FaMapMarkerAlt, FaUser, FaCalendar } from 'react-icons/fa';

// Composants
import LoadingSpinner from '../components/common/LoadingSpinner';
import ProductReviews from '../components/products/ProductReviews';

// Services
import productService from '../services/productService';

// Redux
import { addToCart } from '../redux/slices/cartSlice';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  // Récupérer les détails du produit
  const { data: product, isLoading, error } = useQuery(
    ['product', id],
    () => productService.getProductById(id),
    {
      staleTime: 5 * 60 * 1000, // 5 minutes
    }
  );

  // Récupérer les produits similaires
  const { data: similarProducts } = useQuery(
    ['similarProducts', id, product?.category],
    () => productService.getSimilarProducts(id, product?.category),
    {
      enabled: !!product?.category,
      staleTime: 5 * 60 * 1000,
    }
  );

  const handleAddToCart = () => {
    if (!user) {
      toast.error('Veuillez vous connecter pour ajouter des produits au panier');
      navigate('/login');
      return;
    }

    dispatch(addToCart({
      id: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: parseInt(quantity),
      seller: product.seller
    }));

    toast.success('Produit ajouté au panier !');
  };

  const handleBuyNow = () => {
    if (!user) {
      toast.error('Veuillez vous connecter pour effectuer un achat');
      navigate('/login');
      return;
    }

    // Ajouter au panier et rediriger vers le checkout
    dispatch(addToCart({
      id: product._id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: parseInt(quantity),
      seller: product.seller
    }));

    navigate('/checkout');
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
    toast.success(isFavorite ? 'Retiré des favoris' : 'Ajouté aux favoris');
  };

  const shareProduct = () => {
    if (navigator.share) {
      navigator.share({
        title: product?.name,
        text: product?.description,
        url: window.location.href,
      });
    } else {
      // Fallback pour les navigateurs qui ne supportent pas l'API Share
      navigator.clipboard.writeText(window.location.href);
      toast.success('Lien copié dans le presse-papiers !');
    }
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Produit non trouvé</h1>
          <p className="text-gray-600 mb-6">Le produit que vous recherchez n'existe pas ou a été supprimé.</p>
          <button
            onClick={() => navigate('/products')}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Retour aux produits
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2">
              <li>
                <button
                  onClick={() => navigate('/')}
                  className="text-gray-500 hover:text-gray-700"
                >
                  Accueil
                </button>
              </li>
              <li>
                <span className="text-gray-400 mx-2">/</span>
              </li>
              <li>
                <button
                  onClick={() => navigate('/products')}
                  className="text-gray-500 hover:text-gray-700"
                >
                  Produits
                </button>
              </li>
              <li>
                <span className="text-gray-400 mx-2">/</span>
              </li>
              <li className="text-gray-900 font-medium">{product.name}</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Galerie d'images */}
          <div className="space-y-4">
            <div className="aspect-w-1 aspect-h-1 bg-white rounded-lg overflow-hidden">
              <img
                src={product.images[selectedImage] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = '/images/product-placeholder.svg';
                }}
              />
            </div>
            
            {/* Miniatures */}
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-w-1 aspect-h-1 rounded-lg overflow-hidden border-2 ${
                      selectedImage === index ? 'border-green-500' : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = '/images/product-placeholder.svg';
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Informations produit */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={`w-5 h-5 ${
                        i < (product.rating || 0) ? 'text-yellow-400' : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-gray-600">({product.reviewCount || 0} avis)</span>
                </div>
                <button
                  onClick={toggleFavorite}
                  className={`p-2 rounded-full ${
                    isFavorite ? 'text-red-500' : 'text-gray-400'
                  } hover:text-red-500 transition-colors`}
                >
                  <FaHeart className="w-5 h-5" />
                </button>
                <button
                  onClick={shareProduct}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-full transition-colors"
                >
                  <FaShare className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Prix */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-bold text-green-600">
                  {product.price?.toLocaleString('fr-FR')} FCFA
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-lg text-gray-500 line-through">
                    {product.originalPrice.toLocaleString('fr-FR')} FCFA
                  </span>
                )}
              </div>
              {product.originalPrice && product.originalPrice > product.price && (
                <div className="mt-2">
                  <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm font-medium">
                    -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% de réduction
                  </span>
                </div>
              )}
            </div>

            {/* Informations clés */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2">
                <FaMapMarkerAlt className="text-green-600" />
                <span className="text-sm text-gray-600">Origine: {product.origin}</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaLeaf className="text-green-600" />
                <span className="text-sm text-gray-600">Catégorie: {product.category}</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaUser className="text-green-600" />
                <span className="text-sm text-gray-600">Vendeur: {product.seller?.firstName} {product.seller?.lastName}</span>
              </div>
              <div className="flex items-center space-x-2">
                <FaCalendar className="text-green-600" />
                <span className="text-sm text-gray-600">Disponible depuis: {new Date(product.createdAt).toLocaleDateString('fr-FR')}</span>
              </div>
            </div>

            {/* Quantité */}
            <div>
              <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-2">
                Quantité
              </label>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
                >
                  -
                </button>
                <input
                  type="number"
                  id="quantity"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-20 h-10 border border-gray-300 rounded-lg text-center"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50"
                >
                  +
                </button>
              </div>
            </div>

            {/* Boutons d'action */}
            <div className="space-y-3">
              <button
                onClick={handleBuyNow}
                className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 transition-colors"
              >
                Acheter maintenant
              </button>
              <button
                onClick={handleAddToCart}
                className="w-full border-2 border-green-600 text-green-600 py-3 px-6 rounded-lg font-medium hover:bg-green-50 transition-colors"
              >
                Ajouter au panier
              </button>
            </div>

            {/* Garanties */}
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Garanties incluses</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <FaShieldAlt className="text-blue-600" />
                  <span className="text-sm text-gray-600">Paiement sécurisé</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaTruck className="text-blue-600" />
                  <span className="text-sm text-gray-600">Livraison garantie</span>
                </div>
                <div className="flex items-center space-x-2">
                  <FaLeaf className="text-blue-600" />
                  <span className="text-sm text-gray-600">Qualité certifiée</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description détaillée */}
        <div className="mt-16">
          <div className="bg-white rounded-lg shadow-sm p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Description</h2>
            <div className="prose max-w-none">
              <p className="text-gray-600 leading-relaxed mb-4">
                {product.description}
              </p>
              
              {product.specifications && (
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Spécifications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                        <span className="font-medium text-gray-700">{key}</span>
                        <span className="text-gray-600">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Avis et commentaires */}
        <div className="mt-16">
          <ProductReviews productId={product._id} />
        </div>

        {/* Produits similaires */}
        {similarProducts && similarProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Produits similaires</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {similarProducts.slice(0, 4).map((similarProduct) => (
                <div
                  key={similarProduct._id}
                  className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => navigate(`/products/${similarProduct._id}`)}
                >
                  <img
                    src={similarProduct.images[0]}
                    alt={similarProduct.name}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      e.target.src = '/images/product-placeholder.svg';
                    }}
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">{similarProduct.name}</h3>
                    <p className="text-green-600 font-bold">
                      {similarProduct.price?.toLocaleString('fr-FR')} FCFA
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;