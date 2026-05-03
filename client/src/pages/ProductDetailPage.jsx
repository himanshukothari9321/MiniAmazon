import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './ProductDetailPage.css';

const Stars = ({ rating }) => {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <span className="stars-lg">
      {'★'.repeat(full)}{half ? '½' : ''}{'☆'.repeat(empty)}
    </span>
  );
};

const ProductDetailPage = () => {
  const { id }            = useParams();
  const navigate          = useNavigate();
  const { addItem }       = useCart();
  const { userInfo }      = useAuth();
  const [product, setProduct]   = useState(null);
  const [loading, setLoading]   = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding]     = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await getProductById(id);
        setProduct(data);
      } catch {
        toast.error('Product not found');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!userInfo) {
      toast.error('Please login to add to cart');
      navigate('/login');
      return;
    }
    try {
      setAdding(true);
      await addItem(product._id, quantity);
      toast.success(`Added ${quantity}x "${product.name}" to cart! 🛒`);
    } catch {
      toast.error('Failed to add to cart');
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <div className="spinner-wrap"><div className="spinner" /></div>;
  if (!product) return null;

  return (
    <div className="page-wrapper">
      {/* Breadcrumb */}
      <nav className="breadcrumb">
        <button onClick={() => navigate('/')} className="breadcrumb-link">Home</button>
        <span className="breadcrumb-sep">›</span>
        <button onClick={() => navigate(`/?category=${product.category}`)} className="breadcrumb-link">
          {product.category}
        </button>
        <span className="breadcrumb-sep">›</span>
        <span className="breadcrumb-current">{product.name}</span>
      </nav>

      <div className="product-detail">
        {/* Left - Image */}
        <div className="product-detail-img-wrap">
          <img src={product.image} alt={product.name} className="product-detail-img" />
        </div>

        {/* Middle - Info */}
        <div className="product-detail-info">
          <span className="product-category-tag">{product.category}</span>
          <h1 className="product-detail-name">{product.name}</h1>

          <div className="product-detail-rating">
            <Stars rating={product.rating} />
            <span className="rating-text">{product.rating?.toFixed(1)} out of 5</span>
            <span className="rating-count-text">({product.numReviews?.toLocaleString()} ratings)</span>
          </div>
          <hr className="divider" />

          <div className="product-detail-price">
            ₹{product.price?.toLocaleString('en-IN')}
          </div>
          <p className="price-note">Inclusive of all taxes. Free delivery on orders over ₹499.</p>

          <hr className="divider" />

          <div className="product-detail-desc">
            <h3>About this item</h3>
            <p>{product.description}</p>
          </div>

          <div className="stock-info">
            {product.stock > 0 ? (
              <span className="in-stock">✅ In Stock ({product.stock} available)</span>
            ) : (
              <span className="out-stock">❌ Out of Stock</span>
            )}
          </div>
        </div>

        {/* Right - Buy Box */}
        <div className="buy-box card">
          <div className="buy-box-price">₹{product.price?.toLocaleString('en-IN')}</div>
          <p className="buy-box-delivery">🚚 FREE Delivery by Tomorrow</p>
          <div className="quantity-selector">
            <label>Quantity:</label>
            <div className="qty-controls">
              <button
                className="qty-btn"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
              >−</button>
              <span className="qty-value">{quantity}</span>
              <button
                className="qty-btn"
                onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                disabled={quantity >= product.stock}
              >+</button>
            </div>
          </div>

          <button
            id="add-to-cart-btn"
            className="btn btn-primary btn-full"
            onClick={handleAddToCart}
            disabled={adding || product.stock === 0}
            style={{ padding: '13px' }}
          >
            {adding ? 'Adding...' : '🛒 Add to Cart'}
          </button>

          <button
            id="buy-now-btn"
            className="btn btn-dark btn-full"
            onClick={async () => {
              await handleAddToCart();
              navigate('/cart');
            }}
            disabled={product.stock === 0}
            style={{ padding: '13px' }}
          >
            ⚡ Buy Now
          </button>

          <div className="buy-box-meta">
            <p>🔒 Secure transaction</p>
            <p>🎁 Gift wrap available</p>
            <p>↩️ 30-day return policy</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
