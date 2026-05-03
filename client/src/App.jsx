import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

// Layout
import Navbar from './components/Navbar';

// Pages
import HomePage          from './pages/HomePage';
import LoginPage         from './pages/LoginPage';
import RegisterPage      from './pages/RegisterPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage          from './pages/CartPage';
import OrdersPage        from './pages/OrdersPage';
import AdminPage         from './pages/AdminPage';

// ── Protected Route: must be logged in ──
const PrivateRoute = ({ children }) => {
  const { userInfo } = useAuth();
  return userInfo ? children : <Navigate to="/login" replace />;
};

// ── Admin Route: must be admin ──
const AdminRoute = ({ children }) => {
  const { userInfo } = useAuth();
  if (!userInfo) return <Navigate to="/login" replace />;
  if (!userInfo.isAdmin) return <Navigate to="/" replace />;
  return children;
};

// ── Footer ──
const Footer = () => (
  <footer style={{
    background: 'var(--color-header2)',
    color: '#aab3c0',
    textAlign: 'center',
    padding: '20px',
    marginTop: '40px',
    fontSize: '0.82rem',
  }}>
    <p>© 2024 Mini Amazon — Built with ❤️ using MERN Stack</p>
    <p style={{ marginTop: 4, color: '#6b7280' }}>
      React · Node.js · Express · MongoDB
    </p>
  </footer>
);

// ── App Shell ──
const AppShell = () => (
  <>
    <Navbar />
    <Routes>
      <Route path="/"           element={<HomePage />} />
      <Route path="/login"      element={<LoginPage />} />
      <Route path="/register"   element={<RegisterPage />} />
      <Route path="/product/:id" element={<ProductDetailPage />} />
      <Route
        path="/cart"
        element={<PrivateRoute><CartPage /></PrivateRoute>}
      />
      <Route
        path="/orders"
        element={<PrivateRoute><OrdersPage /></PrivateRoute>}
      />
      <Route
        path="/admin"
        element={<AdminRoute><AdminPage /></AdminRoute>}
      />
      {/* Catch-all → Home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    <Footer />
  </>
);

// ── Root App with Providers ──
const App = () => (
  <Router>
    <AuthProvider>
      <CartProvider>
        <AppShell />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#1f2937',
              color: '#fff',
              borderRadius: '10px',
              fontSize: '0.88rem',
              boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
            },
            success: { iconTheme: { primary: '#22c55e', secondary: '#fff' } },
            error:   { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
          }}
        />
      </CartProvider>
    </AuthProvider>
  </Router>
);

export default App;
