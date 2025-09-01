import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createProductReview } from '../../redux/slices/productSlice';
import { toast } from 'react-hot-toast';
import { FaStar } from 'react-icons/fa';

const ProductReviews = ({ productId }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { currentProduct, reviewLoading, reviewError } = useSelector((state) => state.product);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const submitHandler = (e) => {
    e.preventDefault();
    if (rating === 0) {
      toast.error('Veuillez sélectionner une note');
      return;
    }
    if (!comment.trim()) {
      toast.error('Veuillez ajouter un commentaire');
      return;
    }
    
    dispatch(createProductReview({ 
      productId, 
      review: { rating: parseInt(rating), comment: comment.trim() } 
    }));
    
    setRating(0);
    setComment('');
  };

  // Utiliser les données du produit actuel ou des props
  const product = currentProduct || { reviews: [] };

  return (
    <div className="mt-16">
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Avis des clients</h2>
        
        {product.reviews && product.reviews.length > 0 ? (
          <div className="space-y-6">
            {product.reviews.map((review) => (
              <div key={review._id} className="border-b border-gray-200 pb-6 last:border-b-0">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-gray-900">
                      {review.user?.firstName} {review.user?.lastName}
                    </span>
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating ? 'text-yellow-400' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">
                    {new Date(review.createdAt).toLocaleDateString('fr-FR')}
                  </span>
                </div>
                <p className="text-gray-700">{review.comment}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-600">Aucun avis pour le moment. Soyez le premier à donner votre avis !</p>
        )}

        {/* Formulaire d'avis */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Écrire un avis</h3>
          
          {user ? (
            <form onSubmit={submitHandler} className="space-y-4">
              <div>
                <label htmlFor="rating" className="block text-sm font-medium text-gray-700 mb-2">
                  Note *
                </label>
                <select
                  id="rating"
                  value={rating}
                  onChange={(e) => setRating(parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                >
                  <option value="0">Sélectionner une note...</option>
                  <option value="1">1 - Mauvais</option>
                  <option value="2">2 - Passable</option>
                  <option value="3">3 - Bon</option>
                  <option value="4">4 - Très bon</option>
                  <option value="5">5 - Excellent</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-2">
                  Commentaire *
                </label>
                <textarea
                  id="comment"
                  rows="4"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Partagez votre expérience avec ce produit..."
                  required
                ></textarea>
              </div>
              
              {reviewError && (
                <div className="text-red-600 text-sm">
                  {reviewError}
                </div>
              )}
              
              <button
                type="submit"
                disabled={reviewLoading}
                className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {reviewLoading ? 'Envoi en cours...' : 'Soumettre l\'avis'}
              </button>
            </form>
          ) : (
            <div className="text-center py-6">
              <p className="text-gray-600 mb-4">
                Veuillez vous connecter pour écrire un avis.
              </p>
              <a
                href="/login"
                className="inline-flex items-center px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                Se connecter
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductReviews;
