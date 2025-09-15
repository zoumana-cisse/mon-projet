import React from 'react';
import { useSelector } from 'react-redux';

const DebugUserInfo = () => {
  const { user, isAuthenticated } = useSelector(state => state.auth);

  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 bg-black text-white p-4 rounded-lg text-xs max-w-sm z-50">
      <h4 className="font-bold mb-2">Debug - User Info</h4>
      <p>Authenticated: {isAuthenticated ? 'Yes' : 'No'}</p>
      {user && (
        <>
          <p>Email: {user.email}</p>
          <p>Role: {user.role}</p>
          <p>Name: {user.firstName} {user.lastName}</p>
          <p>ID: {user._id}</p>
        </>
      )}
    </div>
  );
};

export default DebugUserInfo;