import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { userInfo, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      {/* Top Bar */}
      <div className="navbar-top">
        <div className="navbar-inner">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <span className="logo-text">mini</span>
            <span className="logo-amazon">amazon</span>
            <span className="logo-dot">.</span>
          </Link>

          {/* Search Bar */}
          <div className="navbar-search">
            <input
              type="text"
              placeholder="Search products..."
              className="navbar-search-input"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.target.value.trim()) {
                  navigate(`/?search=${encodeURIComponent(e.target.value.trim())}`);
                }
              }}
            />
            <button className="navbar-search-btn" aria-label="Search">
              🔍
            </button>
          </div>

          {/* Nav Actions */}
          <nav className="navbar-actions">
            {userInfo ? (
              <>
                <div className="navbar-dropdown">
                  <button className="navbar-btn">
                    <span className="nav-label">Hello, {userInfo.name.split(' ')[0]}</span>
                    <span className="nav-sublabel">Account ▾</span>
                  </button>
                  <div className="dropdown-menu">
                    <Link to="/orders" className="dropdown-item">📦 My Orders</Link>
                    {userInfo.isAdmin && (
                      <Link to="/admin" className="dropdown-item">🛠️ Admin Panel</Link>
                    )}
                    <button onClick={handleLogout} className="dropdown-item dropdown-logout">
                      🚪 Sign Out
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <Link to="/login" className="navbar-btn">
                <span className="nav-label">Hello, Sign in</span>
                <span className="nav-sublabel">Account &amp; Lists</span>
              </Link>
            )}

            {/* Cart */}
            <Link to="/cart" className="navbar-cart" id="nav-cart-btn">
              <span className="cart-icon">🛒</span>
              {cartCount > 0 && <span className="badge">{cartCount}</span>}
              <span className="cart-label">Cart</span>
            </Link>
          </nav>
        </div>
      </div>

      {/* Bottom Nav Strip */}
      <div className="navbar-bottom">
        <div className="navbar-inner">
          <Link to="/" className="nav-strip-link">🏠 Home</Link>
          <Link to="/?category=Electronics" className="nav-strip-link">📱 Electronics</Link>
          <Link to="/?category=Fashion" className="nav-strip-link">👗 Fashion</Link>
          <Link to="/?category=Books" className="nav-strip-link">📚 Books</Link>
          <Link to="/?category=Home+%26+Kitchen" className="nav-strip-link">🏡 Home & Kitchen</Link>
          <Link to="/?category=Sports" className="nav-strip-link">⚽ Sports</Link>
          <Link to="/?category=Beauty" className="nav-strip-link">💄 Beauty</Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
