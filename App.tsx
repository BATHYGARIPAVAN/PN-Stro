
import React from 'react';
import { HashRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { BuyerRegisterPage } from './pages/registration/BuyerRegisterPage';
import { SellerRegisterPage } from './pages/registration/SellerRegisterPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { WishlistProvider } from './context/WishlistContext';
import { ToastProvider } from './context/ToastContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastContainer } from './components/ToastContainer';
import { ProtectedRoute } from './routes/ProtectedRoute';

// Pages
import { NotificationsPage } from './pages/NotificationsPage';
import { CategoriesPage } from './pages/CategoriesPage';

// Dashboard Pages
import { DashboardLayout } from './pages/dashboard/components/DashboardLayout';
import { BuyerProjectsPage } from './pages/dashboard/buyer/BuyerProjectsPage';
import { WishlistPage } from './pages/dashboard/buyer/WishlistPage';
import { ProfileSettingsPage } from './pages/dashboard/buyer/ProfileSettingsPage';
import { SellerProjectsPage } from './pages/dashboard/seller/SellerProjectsPage';
import { AddProjectPage } from './pages/dashboard/seller/AddProjectPage';
import { EditProjectPage } from './pages/dashboard/seller/EditProjectPage';
import { SalesHistoryPage } from './pages/dashboard/seller/SalesHistoryPage';
import { SellerAnalyticsPage } from './pages/dashboard/seller/SellerAnalyticsPage';
import { SellerEarningsPage } from './pages/dashboard/seller/SellerEarningsPage';
import { AdminReportsPage } from './pages/dashboard/admin/AdminReportsPage';
import { AdminUsersPage } from './pages/dashboard/admin/AdminUsersPage';
import { AdminProjectsPage } from './pages/dashboard/admin/AdminProjectsPage';
import { AdminOrdersPage } from './pages/dashboard/admin/AdminOrdersPage';
import { InvoicePage } from './pages/dashboard/buyer/InvoicePage';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AppContent: React.FC = () => {
    const location = useLocation();
    const isDashboard = location.pathname.startsWith('/buyer') || 
                        location.pathname.startsWith('/seller') || 
                        location.pathname.startsWith('/admin');

    return (
        <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
            {!isDashboard && <Navbar />}
            
            <main className="flex-grow">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/projects/:id" element={<ProjectDetailPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/categories" element={<CategoriesPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/checkout" element={<CheckoutPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/register/buyer" element={<BuyerRegisterPage />} />
                    <Route path="/register/seller" element={<SellerRegisterPage />} />

                    <Route element={<ProtectedRoute />}>
                        <Route path="/notifications" element={<NotificationsPage />} />
                        <Route path="/buyer" element={<DashboardLayout />}>
                            <Route index element={<Navigate to="/buyer/projects" replace />} />
                            <Route path="projects" element={<BuyerProjectsPage />} />
                            <Route path="invoice/:orderId" element={<InvoicePage />} />
                            <Route path="wishlist" element={<WishlistPage />} />
                            <Route path="cart" element={<CartPage />} />
                            <Route path="profile" element={<ProfileSettingsPage />} />
                        </Route>
                        <Route path="/seller" element={<DashboardLayout />}>
                            <Route index element={<Navigate to="/seller/projects" replace />} />
                            <Route path="projects" element={<SellerProjectsPage />} />
                            <Route path="projects/add" element={<AddProjectPage />} />
                            <Route path="projects/edit/:projectId" element={<EditProjectPage />} />
                            <Route path="sales" element={<SalesHistoryPage />} />
                            <Route path="analytics" element={<SellerAnalyticsPage />} />
                            <Route path="earnings" element={<SellerEarningsPage />} />
                            <Route path="wishlist" element={<WishlistPage />} />
                            <Route path="cart" element={<CartPage />} />
                            <Route path="profile" element={<ProfileSettingsPage />} />
                        </Route>
                        <Route path="/admin" element={<DashboardLayout />}>
                            <Route index element={<Navigate to="/admin/reports" replace />} />
                            <Route path="reports" element={<AdminReportsPage />} />
                            <Route path="users" element={<AdminUsersPage />} />
                            <Route path="projects" element={<AdminProjectsPage />} />
                            <Route path="orders" element={<AdminOrdersPage />} />
                            <Route path="cart" element={<CartPage />} />
                            <Route path="profile" element={<ProfileSettingsPage />} />
                        </Route>
                    </Route>
                </Routes>
            </main>
            {!isDashboard && <Footer />}
            <ToastContainer />
        </div>
    );
};

function App() {
  return (
    <HashRouter>
      <AuthProvider>
          <ThemeProvider>
            <NotificationProvider>
              <CartProvider>
                <WishlistProvider>
                  <ToastProvider>
                    <ScrollToTop />
                    <AppContent />
                  </ToastProvider>
                </WishlistProvider>
              </CartProvider>
            </NotificationProvider>
          </ThemeProvider>
      </AuthProvider>
    </HashRouter>
  );
}

export default App;
