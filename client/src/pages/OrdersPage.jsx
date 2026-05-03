import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getOrders } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './OrdersPage.css';

const STATUS_COLORS = {
  Pending:    { bg: '#fff7ed', color: '#c2410c', border: '#fed7aa' },
  Processing: { bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' },
  Shipped:    { bg: '#f0fdf4', color: '#15803d', border: '#bbf7d0' },
  Delivered:  { bg: '#f0fdf4', color: '#166534', border: '#86efac' },
  Cancelled:  { bg: '#fef2f2', color: '#991b1b', border: '#fecaca' },
};

const OrdersPage = () => {
  const { userInfo } = useAuth();
  const navigate     = useNavigate();
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState('');

  useEffect(() => {
    if (!userInfo) { navigate('/login'); return; }
    fetchOrders();
  }, [userInfo]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const { data } = await getOrders();
      setOrders(data);
    } catch {
      setError('Failed to load orders.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (iso) =>
    new Date(iso).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'long', year: 'numeric',
    });

  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>;

  return (
    <div className="page-wrapper">
      <h1 className="section-title">📦 My Orders</h1>

      {error && <div className="alert alert-error">{error}</div>}

      {orders.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📦</div>
          <h3>No orders yet</h3>
          <p>Start shopping to place your first order!</p>
          <button className="btn btn-primary" onClick={() => navigate('/')} style={{ marginTop: 20 }}>
            Shop Now
          </button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => {
            const statusStyle = STATUS_COLORS[order.status] || STATUS_COLORS.Pending;
            return (
              <div key={order._id} className="order-card card" id={`order-${order._id}`}>
                {/* Order Header */}
                <div className="order-header">
                  <div className="order-meta">
                    <div className="order-id">
                      <span className="meta-label">ORDER ID</span>
                      <span className="meta-value">#{order._id.slice(-8).toUpperCase()}</span>
                    </div>
                    <div className="order-date">
                      <span className="meta-label">PLACED ON</span>
                      <span className="meta-value">{formatDate(order.createdAt)}</span>
                    </div>
                    <div className="order-total-meta">
                      <span className="meta-label">TOTAL</span>
                      <span className="meta-value total-amount">
                        ₹{order.totalPrice?.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                  <span
                    className="order-status-badge"
                    style={{
                      background: statusStyle.bg,
                      color: statusStyle.color,
                      border: `1px solid ${statusStyle.border}`,
                    }}
                  >
                    {order.status}
                  </span>
                </div>

                {/* Order Products */}
                <div className="order-products">
                  {order.products.map((item, idx) => (
                    <div key={idx} className="order-product-row">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="order-product-img"
                      />
                      <div className="order-product-info">
                        <span className="order-product-name">{item.name}</span>
                        <span className="order-product-qty">Qty: {item.quantity}</span>
                      </div>
                      <span className="order-item-price">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default OrdersPage;
