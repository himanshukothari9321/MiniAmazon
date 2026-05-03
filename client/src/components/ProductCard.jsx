import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './ProductCard.css';

// Helper to render star rating
const Stars = ({ rating }) => {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <span className="stars" aria-label={`Rating: ${rating} out of 5`}>
      {'★'.repeat(full)}
      {half ? '½' : ''}
      {'☆'.repeat(empty)}
    </span>
  );
};

const ProductCard = ({ product }) => {
  const { addItem } = useCart();
  const { userInfo } = useAuth();

  const handleAddToCart = async (e) => {
    e.preventDefault(); // Prevent navigating to product page
    if (!userInfo) {
      toast.error('Please login to add items to cart');
      return;
    }
    try {
      await addItem(product._id, 1);
      toast.success(`"${product.name}" added to cart! 🛒`);
    } catch {
      toast.error('Failed to add to cart');
    }
  };

  return (
    <Link to={`/product/${product._id}`} className="product-card card" id={`product-${product._id}`}>
      {/* Product image */}
      <div className="product-card-img-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="product-card-img"
          loading="lazy"
        />
        {product.stock < 10 && (
          <span className="stock-badge">Only {product.stock} left!</span>
        )}
      </div>

      {/* Info */}
      <div className="product-card-body">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-rating">
          <Stars rating={product.rating || 4} />
          <span className="rating-count">({product.numReviews?.toLocaleString() || 0})</span>
        </div>
        <div className="product-price">
          ₹{product.price?.toLocaleString('en-IN')}
        </div>
        <button
          className="btn btn-primary btn-full add-cart-btn"
          onClick={handleAddToCart}
          id={`add-cart-${product._id}`}
        >
          Add to Cart
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;
