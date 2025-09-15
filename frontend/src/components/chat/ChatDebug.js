import React from 'react';

const ChatDebug = ({ product }) => {
  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded p-3 text-xs">
      <h4 className="font-semibold text-yellow-800 mb-2">Debug Info:</h4>
      <div className="space-y-1 text-yellow-700">
        <div>Product ID: {product?._id || 'undefined'}</div>
        <div>Product Name: {product?.name || 'undefined'}</div>
        <div>Seller Object: {JSON.stringify(product?.seller, null, 2)}</div>
        <div>Seller ID: {product?.seller?._id || product?.seller || 'undefined'}</div>
        <div>Seller Name: {product?.seller?.firstName} {product?.seller?.lastName}</div>
      </div>
    </div>
  );
};

export default ChatDebug;