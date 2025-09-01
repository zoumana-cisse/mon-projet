import React from 'react';
import { Link } from 'react-router-dom';
import { FiCheckCircle } from 'react-icons/fi';

const SuccessPage = () => {
  return (
    <div className="container mx-auto p-4 text-center">
      <FiCheckCircle className="text-green-500 text-6xl mx-auto mb-4" />
      <h1 className="text-2xl font-bold mb-4">Paiement réussi !</h1>
      <p className="text-lg mb-4">Votre commande a été passée avec succès.</p>
      <Link to="/user/orders" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Voir mes commandes
      </Link>
    </div>
  );
};

export default SuccessPage;
