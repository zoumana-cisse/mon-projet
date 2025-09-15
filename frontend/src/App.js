import BuyerInfoPage from './pages/user/BuyerInfoPage';
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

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
import CheckoutPage from './pages/user/CheckoutPage';
import MessagesPage from './pages/MessagesPage';
import ChatDemoPage from './pages/ChatDemoPage';
import FavoritesPage from './pages/FavoritesPage';


// Pages vendeur
import SellerDashboardPage from './pages/seller/SellerDashboardPage';
import SellerProductsPage from './pages/seller/SellerProductsPage';
import AddProductPage from './pages/seller/AddProductPage';
import SellerMessagesPage from './pages/seller/SellerMessagesPage';
import SellerChatsPage from './pages/seller/SellerChatsPage';
import SellerNotificationsPage from './pages/seller/SellerNotificationsPage';
import UserNotificationsPage from './pages/user/UserNotificationsPage';
import PaymentMethodsPage from './pages/PaymentMethodsPage';
import PaymentSuccessPage from './pages/PaymentSuccessPage';
import MockPaymentPage from './pages/MockPaymentPage';
import NotificationToggle from './components/common/NotificationToggle';
import { Toaster } from 'react-hot-toast';
import SellerOrdersPage from './pages/seller/SellerOrdersPage';
import ProductStatsPage from './pages/seller/ProductStatsPage';
import SimpleLoginPage from './pages/SimpleLoginPage';

// Pages admin
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminProductsPage from './pages/admin/AdminProductsPage';
import AdminOrdersPage from './pages/admin/AdminOrdersPage';
import AdminAnalyticsPage from './pages/admin/AdminAnalyticsPage';
import AdminSecurityPage from './pages/admin/AdminSecurityPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';
import AdminSupportPage from './pages/admin/AdminSupportPage';

// Composants
import LoadingSpinner from './components/common/LoadingSpinner';
import ProtectedRoute from './components/auth/ProtectedRoute';
import PublicRoute from './components/auth/PublicRoute';
// import AuthInitializer from './components/auth/AuthInitializer';

// Hook
import useAuth from './hooks/useAuth';

// Créer une instance QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  const { loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <QueryClientProvider client={queryClient}>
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
            <Route path="/payment-methods" element={<PaymentMethodsPage />} />
            <Route path="/payment/success" element={<PaymentSuccessPage />} />
            <Route path="/payment/mock" element={<MockPaymentPage />} />
            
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
            <Route path="/buyer-info" element={<BuyerInfoPage />} />
            <Route path="/favorites" element={<ProtectedRoute><FavoritesPage /></ProtectedRoute>} />

            <Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
            <Route path="/messages" element={<ProtectedRoute><MessagesPage /></ProtectedRoute>} />
            <Route path="/chat-demo" element={<ChatDemoPage />} />

            {/* Routes vendeur */}
            <Route path="/seller" element={<ProtectedRoute allowedRoles={['seller', 'admin']}><SellerDashboardPage /></ProtectedRoute>} />
            <Route path="/seller/dashboard" element={<ProtectedRoute allowedRoles={['seller', 'admin']}><SellerDashboardPage /></ProtectedRoute>} />
            <Route path="/seller/products" element={<ProtectedRoute allowedRoles={['seller', 'admin']}><SellerProductsPage /></ProtectedRoute>} />
            <Route path="/seller/products/add" element={<ProtectedRoute allowedRoles={['seller', 'admin']}><AddProductPage /></ProtectedRoute>} />
            <Route path="/seller/messages" element={<ProtectedRoute allowedRoles={['seller', 'admin']}><SellerMessagesPage /></ProtectedRoute>} />
            <Route path="/seller/chats" element={<ProtectedRoute allowedRoles={['seller', 'admin']}><SellerChatsPage /></ProtectedRoute>} />
            <Route path="/seller/notifications" element={<ProtectedRoute allowedRoles={['seller', 'admin']}><SellerNotificationsPage /></ProtectedRoute>} />
            <Route path="/notifications" element={<ProtectedRoute><UserNotificationsPage /></ProtectedRoute>} />
            <Route path="/seller/orders" element={<ProtectedRoute allowedRoles={['seller', 'admin']}><SellerOrdersPage /></ProtectedRoute>} />
            <Route path="/seller/products/:productId/stats" element={<ProtectedRoute allowedRoles={['seller', 'admin']}><ProductStatsPage /></ProtectedRoute>} />
            <Route path="/test-login" element={<SimpleLoginPage />} />

            {/* Routes admin */}
            <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboardPage /></ProtectedRoute>} />
            <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboardPage /></ProtectedRoute>} />
            <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['admin']}><AdminUsersPage /></ProtectedRoute>} />
            <Route path="/admin/products" element={<ProtectedRoute allowedRoles={['admin']}><AdminProductsPage /></ProtectedRoute>} />
            <Route path="/admin/orders" element={<ProtectedRoute allowedRoles={['admin']}><AdminOrdersPage /></ProtectedRoute>} />
            <Route path="/admin/analytics" element={<ProtectedRoute allowedRoles={['admin']}><AdminAnalyticsPage /></ProtectedRoute>} />
            <Route path="/admin/security" element={<ProtectedRoute allowedRoles={['admin']}><AdminSecurityPage /></ProtectedRoute>} />
            <Route path="/admin/settings" element={<ProtectedRoute allowedRoles={['admin']}><AdminSettingsPage /></ProtectedRoute>} />
            <Route path="/admin/support" element={<ProtectedRoute allowedRoles={['admin']}><AdminSupportPage /></ProtectedRoute>} />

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
        
        {/* Configuration des toasts */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#363636',
              color: '#fff',
              padding: '12px 16px',
              borderRadius: '8px',
              fontSize: '14px',
              cursor: 'pointer'
            },
            success: {
              style: {
                background: '#10B981',
                color: '#fff'
              },
              iconTheme: {
                primary: '#fff',
                secondary: '#10B981'
              }
            },
            error: {
              style: {
                background: '#EF4444',
                color: '#fff'
              },
              iconTheme: {
                primary: '#fff',
                secondary: '#EF4444'
              }
            },
            onClick: (toast) => toast.dismiss()
          }}
        />
        
        {/* Bouton pour activer/désactiver les notifications */}
        <NotificationToggle />
        
      </div>
    </QueryClientProvider>
  );
}

export default App;
