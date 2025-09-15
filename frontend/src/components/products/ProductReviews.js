import React, { useState } from 'react';
import { FaStar, FaUser } from 'react-icons/fa';

const ProductReviews = ({ productId }) => {
  const [reviews] = useState([
    {
      id: 1,
      userName: 'Marie Diallo',
      rating: 5,
      comment: 'Excellent produit ! Très bonne qualité et livraison rapide.',
      date: '2024-01-15',
      verified: true
    },
    {
      id: 2,
      userName: 'Amadou Bah',
      rating: 4,
      comment: 'Bon produit, conforme à la description. Je recommande.',
      date: '2024-01-10',
      verified: true
    },
    {
      id: 3,
      userName: 'Fatou Camara',
      rating: 5,
      comment: 'Parfait ! Exactement ce que je cherchais.',
      date: '2024-01-08',
      verified: false
    }
  ]);

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;

  return (
    <div className="bg-white rounded-lg shadow-sm p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Avis clients</h2>
        <div className="flex items-center space-x-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={`w-5 h-5 ${
                  i < Math.round(averageRating) ? 'text-yellow-400' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-lg font-semibold text-gray-900">
            {averageRating.toFixed(1)}
          </span>
          <span className="text-gray-600">({reviews.length} avis)</span>
        </div>
      </div>

      <div className="space-y-6">
        {reviews.map((review) => (
          <div key={review.id} className="border-b border-gray-100 pb-6 last:border-b-0">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                <FaUser className="w-5 h-5 text-gray-500" />
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <h4 className="font-medium text-gray-900">{review.userName}</h4>
                  {review.verified && (
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">
                      Achat vérifié
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-2 mb-2">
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
                  <span className="text-sm text-gray-500">
                    {new Date(review.date).toLocaleDateString('fr-FR')}
                  </span>
                </div>
                <p className="text-gray-700">{review.comment}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t">
        <button 
          onClick={() => {
            // Simuler l'ouverture d'un modal d'avis
            const rating = prompt('Notez ce produit de 1 à 5 étoiles:');
            const comment = prompt('Votre commentaire:');
            
            if (rating && comment) {
              alert(`Merci pour votre avis ! Note: ${rating}/5\nCommentaire: ${comment}`);
            }
          }}
          className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 transition-colors"
        >
          Laisser un avis
        </button>
      </div>
    </div>
  );
};

export default ProductReviews;