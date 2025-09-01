import React from 'react';
import { Link } from 'react-router-dom';

const CategoryCard = ({ category }) => {
  return (
    <Link 
      to={`/products?category=${category.slug}`}
      className="block bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden"
    >
      <div className="aspect-w-16 aspect-h-9">
        <img 
          src={category.image || '/placeholder-category.jpg'} 
          alt={category.name}
          className="w-full h-32 object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
        <p className="text-sm text-gray-600 mb-2">{category.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-sm text-blue-600 font-medium">
            {category.productCount || 0} produits
          </span>
          <span className="text-sm text-gray-500">→</span>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;