import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { placeOrder } from '../services/api';
import toast from 'react-hot-toast';
import { useState } from 'react';
import './CartPage.css';

const CartPage = () => {
  const { cart, loading, cartTotal, updateItem, removeItem, clearAll } = useCart();
  const { userInfo } = useAuth();
  const navigate     = useNavigate();
  const [placing, setPlacing] = useState(false);

  if (!userInfo) {
    return (
      <div className="page-wrapper">
        <div className="empty-state">
          <div className="empty-icon">🔒</div>
          <h3>Please sign in to view your cart</h3>
          <button className="btn btn-primary" onClick={() => navigate('/login')} style={{ marginTop: 16 }}>
            Sign In
          </button>
        </div>
      </div>
    );
  }

  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>;

  const items = cart?.items || [];

  const handlePlaceOrder = async () => {
    if (items.length === 0) return;
    try {
      setPlacing(true);
      await placeOrder({});
      await clearAll();
      toast.success('🎉 Order placed successfully!');
      navigate('/orders');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="page-wrapper">
      <h1 className="section-title">🛒 Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Add some products to get started!</p>
          <button className="btn btn-primary" onClick={() => navigate('/')} style={{ marginTop: 20 }}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items">
            {items.map((item) => (
              <div key={item._id} className="cart-item card" id={`cart-item-${item._id}`}>
                <img
                  src={item.product?.image}
                  alt={item.product?.name}
                  className="cart-item-img"
                  onClick={() => navigate(`/product/${item.product?._id}`)}
                />
                <div className="cart-item-info">
                  <h3
                    className="cart-item-name"
                    onClick={() => navigate(`/product/${item.product?._id}`)}
                  >
                    {item.product?.name}
                  </h3>
                  <span className="cart-item-category">{item.product?.category}</span>
                  <div className="cart-item-price">
                    ₹{item.product?.price?.toLocaleString('en-IN')}
                  </div>
                  <div className="cart-item-subtotal">
                    Subtotal: <strong>₹{(item.product?.price * item.quantity)?.toLocaleString('en-IN')}</strong>
                  </div>
                </div>
                <div className="cart-item-actions">
                  {/* Quantity Controls */}
                  <div className="qty-controls">
                    <button
                      className="qty-btn"
                      onClick={() => updateItem(item._id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      id={`qty-dec-${item._id}`}
                    >−</button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => updateItem(item._id, item.quantity + 1)}
                      id={`qty-inc-${item._id}`}
                    >+</button>
                  </div>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => {
                      removeItem(item._id);
                      toast.success('Item removed from cart');
                    }}
                    id={`remove-${item._id}`}
                  >
                    🗑️ Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="cart-summary card">
            <h2 className="summary-title">Order Summary</h2>
            <div className="summary-rows">
              <div className="summary-row">
                <span>Items ({items.reduce((s, i) => s + i.quantity, 0)})</span>
                <span>₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="summary-row">
                <span>Delivery</span>
                <span className="free-delivery">FREE</span>
              </div>
              <div className="summary-row total-row">
                <span>Order Total</span>
                <span>₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>
            <button
              id="place-order-btn"
              className="btn btn-primary btn-full"
              onClick={handlePlaceOrder}
              disabled={placing}
              style={{ padding: '14px', fontSize: '1rem' }}
            >
              {placing ? 'Placing Order...' : '⚡ Place Order'}
            </button>
            <button
              className="btn btn-outline btn-full"
              onClick={() => navigate('/')}
              style={{ marginTop: 8 }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
