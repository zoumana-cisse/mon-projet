import React from 'react';
import { Link } from 'react-router-dom';
import { FiXCircle } from 'react-icons/fi';

const CancelPage = () => {
  return (
    <div className="container mx-auto p-4 text-center">
      <FiXCircle className="text-red-500 text-6xl mx-auto mb-4" />
      <h1 className="text-2xl font-bold mb-4">Paiement annulé</h1>
      <p className="text-lg mb-4">Votre paiement a été annulé. Vous pouvez réessayer.</p>
      <Link to="/user/checkout" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Retour au paiement
      </Link>
    </div>
  );
};

export default CancelPage;
