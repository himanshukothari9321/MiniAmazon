import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import './HomePage.css';

const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Books', 'Home & Kitchen', 'Sports', 'Beauty', 'Toys'];
const SORT_OPTIONS = [
  { value: '', label: 'Featured' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Avg. Customer Review' },
];

const HomePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState('');
  const [minPrice, setMinPrice]     = useState('');
  const [maxPrice, setMaxPrice]     = useState('');

  const searchQuery = searchParams.get('search') || '';
  const category    = searchParams.get('category') || 'All';
  const sort        = searchParams.get('sort') || '';

  useEffect(() => {
    fetchProducts();
  }, [searchQuery, category, sort]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError('');
      const params = {};
      if (searchQuery) params.search = searchQuery;
      if (category && category !== 'All') params.category = category;
      if (sort) params.sort = sort;
      if (minPrice) params.minPrice = minPrice;
      if (maxPrice) params.maxPrice = maxPrice;

      const { data } = await getProducts(params);
      setProducts(data);
    } catch {
      setError('Failed to load products. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (cat) => {
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next);
  };

  const handleSortChange = (e) => {
    const next = new URLSearchParams(searchParams);
    if (!e.target.value) next.delete('sort');
    else next.set('sort', e.target.value);
    setSearchParams(next);
  };

  const applyPriceFilter = () => fetchProducts();

  return (
    <div className="home-page">
      {/* Hero Banner */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Mini Amazon</h1>
          <p className="hero-sub">Discover millions of products at unbeatable prices</p>
          <div className="hero-pills">
            {['📱 Electronics', '👗 Fashion', '📚 Books', '🏡 Home'].map((item) => (
              <span key={item} className="hero-pill">{item}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="page-wrapper home-layout">
        {/* Sidebar Filters */}
        <aside className="sidebar">
          <div className="sidebar-section">
            <h3 className="sidebar-title">Department</h3>
            <ul className="category-list">
              {CATEGORIES.map((cat) => (
                <li key={cat}>
                  <button
                    className={`category-btn ${(category === cat || (cat === 'All' && !category)) ? 'active' : ''}`}
                    onClick={() => handleCategoryChange(cat)}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="sidebar-section">
            <h3 className="sidebar-title">Price Range</h3>
            <div className="price-inputs">
              <input
                type="number"
                placeholder="Min ₹"
                className="form-control price-input"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
              <input
                type="number"
                placeholder="Max ₹"
                className="form-control price-input"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
              <button className="btn btn-primary btn-sm btn-full" onClick={applyPriceFilter}>
                Apply
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="products-main">
          {/* Sort + Results Header */}
          <div className="results-header">
            <p className="results-count">
              {loading ? 'Loading...' : `${products.length} result${products.length !== 1 ? 's' : ''}${searchQuery ? ` for "${searchQuery}"` : ''}`}
            </p>
            <select className="form-control sort-select" value={sort} onChange={handleSortChange}>
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /></div>
          ) : products.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <h3>No products found</h3>
              <p>Try adjusting your filters or search terms</p>
            </div>
          ) : (
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default HomePage;
