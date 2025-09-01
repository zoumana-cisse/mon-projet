import { useSelector } from 'react-redux';

const useAuth = () => {
  const auth = useSelector(state => state.auth || {});
  const { user, isAuthenticated = false, token, loading = false } = auth;

  return {
    user,
    isAuthenticated,
    token,
    loading,
    isAdmin: user?.role === 'admin',
    isSeller: user?.role === 'seller' || user?.role === 'admin',
    isUser: user?.role === 'user',
  };
};

export default useAuth; 