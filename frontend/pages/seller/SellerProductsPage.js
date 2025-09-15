import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import productService from '../../services/productService'; // Import the service

function SellerProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        // Explicitly pass page and limit parameters
        const response = await productService.getSellerProducts({ page: 1, limit: 10 });
        setProducts(response.data.data); // Assuming response.data.data contains the products
        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
        console.error("Error fetching seller products in frontend:", err);
      }
    };

    fetchProducts();
  }, []); // Empty dependency array means this runs once on mount

  if (loading) {
    return <div className="p-4">Chargement des produits...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-500">Erreur: {error.message || "Impossible de charger les produits."}</div>;
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Mes Produits</h1>
      <p>Ceci est une page de remplacement pour Seller Products Page.</p>
      <div className="mt-4">
        <Link to="/seller/products/add" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Ajouter un nouveau produit
        </Link>
      </div>

      <h2 className="text-xl font-semibold mt-8">Produits chargés:</h2>
      {products.length > 0 ? (
        <ul>
          {products.map(product => (
            <li key={product._id} className="border-b py-2">{product.name} - {product.price} XOF</li>
          ))}
        </ul>
      ) : (
        <p>Aucun produit trouvé pour ce vendeur.</p>
      )}
    </div>
  );
}

export default SellerProductsPage;