import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  getProducts, createProduct, updateProduct, deleteProduct,
  getOrders, updateOrderStatus,
} from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import './AdminPage.css';

const EMPTY_FORM = { name: '', price: '', description: '', image: '', category: 'Electronics', stock: '100' };
const CATEGORIES = ['Electronics', 'Fashion', 'Books', 'Home & Kitchen', 'Sports', 'Beauty', 'Toys'];

const AdminPage = () => {
  const { userInfo }   = useAuth();
  const navigate       = useNavigate();
  const [tab, setTab]  = useState('products');

  // Products state
  const [products, setProducts]   = useState([]);
  const [orders, setOrders]       = useState([]);
  const [loading, setLoading]     = useState(true);
  const [form, setForm]           = useState(EMPTY_FORM);
  const [editing, setEditing]     = useState(null); // ID of product being edited
  const [showForm, setShowForm]   = useState(false);

  useEffect(() => {
    if (!userInfo?.isAdmin) { navigate('/'); return; }
    fetchData();
  }, [userInfo]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [prodRes, ordRes] = await Promise.all([getProducts(), getOrders()]);
      setProducts(prodRes.data);
      setOrders(ordRes.data);
    } catch {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, price: Number(form.price), stock: Number(form.stock) };
    try {
      if (editing) {
        await updateProduct(editing, payload);
        toast.success('Product updated!');
      } else {
        await createProduct(payload);
        toast.success('Product added!');
      }
      setForm(EMPTY_FORM);
      setEditing(null);
      setShowForm(false);
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save product');
    }
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name,
      price: product.price,
      description: product.description,
      image: product.image,
      category: product.category,
      stock: product.stock,
    });
    setEditing(product._id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"?`)) return;
    try {
      await deleteProduct(id);
      toast.success('Product deleted');
      fetchData();
    } catch {
      toast.error('Failed to delete product');
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateOrderStatus(id, status);
      toast.success('Order status updated');
      fetchData();
    } catch {
      toast.error('Failed to update status');
    }
  };

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalPrice, 0);

  return (
    <div className="page-wrapper">
      <h1 className="section-title">🛠️ Admin Dashboard</h1>

      {/* Stats Row */}
      <div className="admin-stats">
        {[
          { label: 'Total Products', value: products.length, icon: '📦' },
          { label: 'Total Orders', value: orders.length, icon: '🛒' },
          { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString('en-IN')}`, icon: '💰' },
          { label: 'Pending Orders', value: orders.filter(o => o.status === 'Pending').length, icon: '⏳' },
        ].map((stat) => (
          <div key={stat.label} className="stat-card card">
            <span className="stat-icon">{stat.icon}</span>
            <div className="stat-info">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="admin-tabs">
        <button
          id="tab-products"
          className={`admin-tab ${tab === 'products' ? 'active' : ''}`}
          onClick={() => setTab('products')}
        >📦 Products</button>
        <button
          id="tab-orders"
          className={`admin-tab ${tab === 'orders' ? 'active' : ''}`}
          onClick={() => setTab('orders')}
        >🛒 Orders</button>
      </div>

      {/* ── PRODUCTS TAB ── */}
      {tab === 'products' && (
        <div>
          <div className="tab-header">
            <h2 className="tab-title">Product Management</h2>
            <button
              id="add-product-btn"
              className="btn btn-primary"
              onClick={() => { setForm(EMPTY_FORM); setEditing(null); setShowForm(!showForm); }}
            >
              {showForm ? '✕ Cancel' : '+ Add Product'}
            </button>
          </div>

          {/* Product Form */}
          {showForm && (
            <form className="product-form card" onSubmit={handleProductSubmit} id="product-form">
              <h3 className="form-title">{editing ? 'Edit Product' : 'Add New Product'}</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label>Product Name</label>
                  <input name="name" className="form-control" value={form.name} onChange={handleFormChange} required placeholder="Product name" />
                </div>
                <div className="form-group">
                  <label>Price (₹)</label>
                  <input name="price" type="number" className="form-control" value={form.price} onChange={handleFormChange} required placeholder="0" min="0" />
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select name="category" className="form-control" value={form.category} onChange={handleFormChange}>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Stock</label>
                  <input name="stock" type="number" className="form-control" value={form.stock} onChange={handleFormChange} min="0" />
                </div>
                <div className="form-group form-full">
                  <label>Image URL</label>
                  <input name="image" className="form-control" value={form.image} onChange={handleFormChange} required placeholder="https://..." />
                </div>
                <div className="form-group form-full">
                  <label>Description</label>
                  <textarea name="description" className="form-control" value={form.description} onChange={handleFormChange} required rows={3} placeholder="Product description..." />
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" id="save-product-btn" className="btn btn-primary">
                  {editing ? '💾 Update Product' : '➕ Add Product'}
                </button>
                <button type="button" className="btn btn-outline" onClick={() => { setShowForm(false); setEditing(null); setForm(EMPTY_FORM); }}>
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Products Table */}
          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /></div>
          ) : (
            <div className="admin-table-wrap card">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Image</th><th>Name</th><th>Category</th>
                    <th>Price</th><th>Stock</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p._id} id={`product-row-${p._id}`}>
                      <td><img src={p.image} alt={p.name} className="table-img" /></td>
                      <td className="product-name-cell">{p.name}</td>
                      <td><span className="category-chip">{p.category}</span></td>
                      <td className="price-cell">₹{p.price?.toLocaleString('en-IN')}</td>
                      <td>
                        <span className={`stock-indicator ${p.stock < 10 ? 'low' : ''}`}>
                          {p.stock}
                        </span>
                      </td>
                      <td>
                        <div className="action-btns">
                          <button className="btn btn-outline btn-sm" onClick={() => handleEdit(p)} id={`edit-${p._id}`}>✏️ Edit</button>
                          <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p._id, p.name)} id={`delete-${p._id}`}>🗑️ Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ── ORDERS TAB ── */}
      {tab === 'orders' && (
        <div>
          <h2 className="tab-title" style={{ marginBottom: 16 }}>All Orders</h2>
          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /></div>
          ) : orders.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🛒</div>
              <h3>No orders yet</h3>
            </div>
          ) : (
            <div className="admin-table-wrap card">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order ID</th><th>Customer</th><th>Items</th>
                    <th>Total</th><th>Date</th><th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id} id={`order-row-${order._id}`}>
                      <td className="order-id-cell">#{order._id.slice(-8).toUpperCase()}</td>
                      <td>
                        <div className="customer-info">
                          <strong>{order.user?.name || 'N/A'}</strong>
                          <span>{order.user?.email || ''}</span>
                        </div>
                      </td>
                      <td>{order.products?.length} item(s)</td>
                      <td className="price-cell">₹{order.totalPrice?.toLocaleString('en-IN')}</td>
                      <td className="date-cell">
                        {new Date(order.createdAt).toLocaleDateString('en-IN')}
                      </td>
                      <td>
                        <select
                          className="form-control status-select"
                          value={order.status}
                          onChange={(e) => handleStatusChange(order._id, e.target.value)}
                          id={`status-${order._id}`}
                        >
                          {['Pending','Processing','Shipped','Delivered','Cancelled'].map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminPage;
