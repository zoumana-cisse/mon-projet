import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProfile } from '../../redux/slices/authSlice';
import LoadingSpinner from '../common/LoadingSpinner';

const AuthInitializer = ({ children }) => {
  const dispatch = useDispatch();
  const { token, user, profileLoading } = useSelector(state => state.auth);

  useEffect(() => {
    // Si on a un token mais pas d'utilisateur, récupérer le profil
    if (token && !user && !profileLoading) {
      dispatch(getProfile());
    }
  }, [token, user, profileLoading, dispatch]);

  // Afficher le spinner pendant le chargement initial
  if (profileLoading && token && !user) {
    return <LoadingSpinner />;
  }

  return children;
};

export default AuthInitializer;



























