import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Layout
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

// Pages publiques
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import ProductDetailPage from './pages/ProductDetailPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';
import FAQPage from './pages/FAQPage';
import HelpCenterPage from './pages/HelpCenterPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';
import ExportGuidePage from './pages/ExportGuidePage';

// Pages utilisateur
import DashboardPage from './pages/user/DashboardPage';
import ProfilePage from './pages/user/ProfilePage';
import OrdersPage from './pages/user/OrdersPage';
import CartPage from './pages/user/CartPage';

// Pages vendeur
import SellerDashboardPage from './pages/seller/SellerDashboardPage';
import SellerProductsPage from './pages/seller/SellerProductsPage';
import AddProductPage from './pages/seller/AddProductPage';

// Pages admin
import AdminDashboardPage from './pages/admin/AdminDashboardPage';

// Composants
import LoadingSpinner from './components/common/LoadingSpinner';
import ProtectedRoute from './components/auth/ProtectedRoute';
import PublicRoute from './components/auth/PublicRoute';
import AuthInitializer from './components/auth/AuthInitializer';

// Hook
import useAuth from './hooks/useAuth';

function App() {
  const { loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <AuthInitializer>
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-grow">
          <Routes>
            {/* Routes publiques */}
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/help" element={<HelpCenterPage />} />
            <Route path="/terms" element={<TermsOfServicePage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            <Route path="/export-guide" element={<ExportGuidePage />} />
            
            {/* Routes d'authentification */}
            <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
            <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
            <Route path="/forgot-password" element={<PublicRoute><ForgotPasswordPage /></PublicRoute>} />
            <Route path="/reset-password" element={<PublicRoute><ResetPasswordPage /></PublicRoute>} />

            {/* Routes utilisateur */}
            <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path="/orders" element={<ProtectedRoute><OrdersPage /></ProtectedRoute>} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/chat" element={<ProtectedRoute><div className="p-8"><h1 className="text-2xl">Chat - En développement</h1></div></ProtectedRoute>} />

            {/* Routes vendeur */}
            <Route path="/seller" element={<ProtectedRoute allowedRoles={['seller', 'admin']}><SellerDashboardPage /></ProtectedRoute>} />
            <Route path="/seller/dashboard" element={<ProtectedRoute allowedRoles={['seller', 'admin']}><SellerDashboardPage /></ProtectedRoute>} />
            <Route path="/seller/products" element={<ProtectedRoute allowedRoles={['seller', 'admin']}><SellerProductsPage /></ProtectedRoute>} />
            <Route path="/seller/products/add" element={<ProtectedRoute allowedRoles={['seller', 'admin']}><AddProductPage /></ProtectedRoute>} />
            <Route path="/seller/orders" element={<ProtectedRoute allowedRoles={['seller', 'admin']}><div className="p-8"><h1 className="text-2xl">Commandes vendeur - En développement</h1></div></ProtectedRoute>} />

            {/* Routes admin */}
            <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboardPage /></ProtectedRoute>} />
            <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboardPage /></ProtectedRoute>} />
            <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['admin']}><div className="p-8"><h1 className="text-2xl">Gestion utilisateurs - En développement</h1></div></ProtectedRoute>} />
            <Route path="/admin/products" element={<ProtectedRoute allowedRoles={['admin']}><div className="p-8"><h1 className="text-2xl">Gestion produits - En développement</h1></div></ProtectedRoute>} />
            <Route path="/admin/orders" element={<ProtectedRoute allowedRoles={['admin']}><div className="p-8"><h1 className="text-2xl">Gestion commandes - En développement</h1></div></ProtectedRoute>} />

            {/* Route 404 */}
            <Route path="*" element={
              <div className="p-8 text-center">
                <h1 className="text-2xl font-bold text-gray-900 mb-4">Page non trouvée</h1>
                <a href="/" className="text-blue-500 hover:underline">Retour à l'accueil</a>
              </div>
            } />
          </Routes>
        </main>

        <Footer />
      </div>
    </AuthInitializer>
  );
}

export default App; 