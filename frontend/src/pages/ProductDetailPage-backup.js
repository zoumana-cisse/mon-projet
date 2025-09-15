import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getProductDetails } from '../redux/slices/productSlice';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ProductReviews from '../components/products/ProductReviews';
import AddToCartButton from '../components/cart/AddToCartButton';

const ProductDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { product, loading, error } = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(getProductDetails(id));
  }, [dispatch, id]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <div className="text-red-500 text-center mt-10">{error.message}</div>;
  }

  if (!product) {
    return (
      <div className="text-center mt-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Produit non trouvé</h2>
        <p className="text-gray-600">Le produit que vous recherchez n'existe pas ou a été supprimé.</p>
      </div>
    );
  }

  return (
    <>
      <div className="container mx-auto mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            {product.images && product.images.length > 0 && (
              <img src={product.images[0]} alt={product.name} className="w-full rounded-lg" />
            )}
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <div className="flex items-center mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${i < product.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <span className="text-gray-600 ml-2">({product.numReviews} avis)</span>
            </div>
            <p className="text-2xl font-bold text-blue-600 mb-4">{product.price} €</p>
            <p className="text-gray-700 mb-6">{product.description}</p>
            
            {/* Bouton Ajouter au panier */}
            <div className="flex items-center space-x-4 mb-6">
              <AddToCartButton 
                product={product} 
                className="px-6 py-3 text-lg"
                showQuantity={true}
              />
            </div>
            
            {/* Informations supplémentaires */}
            <div className="space-y-2 text-sm text-gray-600">
              <p><strong>Stock:</strong> {product.stock} {product.unit || 'unité'}</p>
              <p><strong>Catégorie:</strong> {product.category}</p>
              <p><strong>Vendeur:</strong> {product.seller?.name || 'Non spécifié'}</p>
            </div>
          </div>
        </div>
      </div>
      <ProductReviews product={product} />
    </>
  );
};

export default ProductDetailPage;

          <div className="flex items-center space-x-4 mb-6">
            <AddToCartButton 
              product={product} 
              className="px-6 py-3 text-lg"
              showQuantity={true}
            />
          </div>
          
          {/* Informations supplémentaires */}
          <div className="space-y-2 text-sm text-gray-600">
            <p><strong>Stock:</strong> {product.stock} {product.unit || 'unité'}</p>
            <p><strong>Catégorie:</strong> {product.category}</p>
            <p><strong>Vendeur:</strong> {product.seller?.name || 'Non spécifié'}</p>
          </div>
        </div>
      </div>
      <ProductReviews product={product} />
    </div>
  );
};

export default ProductDetailPage;

          <div className="flex items-center space-x-4 mb-6">
            <AddToCartButton 
              product={product} 
              className="px-6 py-3 text-lg"
              showQuantity={true}
            />
          </div>
          
          {/* Informations supplémentaires */}
          <div className="space-y-2 text-sm text-gray-600">
            <p><strong>Stock:</strong> {product.stock} {product.unit || 'unité'}</p>
            <p><strong>Catégorie:</strong> {product.category}</p>
            <p><strong>Vendeur:</strong> {product.seller?.name || 'Non spécifié'}</p>
          </div>
        </div>
      </div>
      <ProductReviews product={product} />
    </div>
  );
};

export default ProductDetailPage;

          <div className="flex items-center space-x-4 mb-6">
            <AddToCartButton 
              product={product} 
              className="px-6 py-3 text-lg"
              showQuantity={true}
            />
          </div>
          
          {/* Informations supplémentaires */}
          <div className="space-y-2 text-sm text-gray-600">
            <p><strong>Stock:</strong> {product.stock} {product.unit || 'unité'}</p>
            <p><strong>Catégorie:</strong> {product.category}</p>
            <p><strong>Vendeur:</strong> {product.seller?.name || 'Non spécifié'}</p>
          </div>
        </div>
      </div>
      <ProductReviews product={product} />
    </div>
  );
};

export default ProductDetailPage;

          <div className="flex items-center space-x-4 mb-6">
            <AddToCartButton 
              product={product} 
              className="px-6 py-3 text-lg"
              showQuantity={true}
            />
          </div>
          
          {/* Informations supplémentaires */}
          <div className="space-y-2 text-sm text-gray-600">
            <p><strong>Stock:</strong> {product.stock} {product.unit || 'unité'}</p>
            <p><strong>Catégorie:</strong> {product.category}</p>
            <p><strong>Vendeur:</strong> {product.seller?.name || 'Non spécifié'}</p>
          </div>
        </div>
      </div>
      <ProductReviews product={product} />
    </div>
  );
};

export default ProductDetailPage;

          <div className="flex items-center space-x-4 mb-6">
            <AddToCartButton 
              product={product} 
              className="px-6 py-3 text-lg"
              showQuantity={true}
            />
          </div>
          
          {/* Informations supplémentaires */}
          <div className="space-y-2 text-sm text-gray-600">
            <p><strong>Stock:</strong> {product.stock} {product.unit || 'unité'}</p>
            <p><strong>Catégorie:</strong> {product.category}</p>
            <p><strong>Vendeur:</strong> {product.seller?.name || 'Non spécifié'}</p>
          </div>
        </div>
      </div>
      <ProductReviews product={product} />
    </div>
  );
};

export default ProductDetailPage;
          <div className="flex items-center space-x-4 mb-6">
            <AddToCartButton 
              product={product} 
              className="px-6 py-3 text-lg"
              showQuantity={true}
            />
          </div>
          
          {/* Informations supplémentaires */}
          <div className="space-y-2 text-sm text-gray-600">
            <p><strong>Stock:</strong> {product.stock} {product.unit || 'unité'}</p>
            <p><strong>Catégorie:</strong> {product.category}</p>
            <p><strong>Vendeur:</strong> {product.seller?.name || 'Non spécifié'}</p>
          </div>
        </div>
      </div>
      <ProductReviews product={product} />
    </div>
  );
};

export default ProductDetailPage;
