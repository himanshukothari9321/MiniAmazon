import axios from 'axios';

// Base axios instance pointing at our backend
const API = axios.create({
  baseURL: '/api',
});

// Attach JWT token from localStorage to every request automatically
API.interceptors.request.use((config) => {
  const userInfo = localStorage.getItem('userInfo');
  if (userInfo) {
    const { token } = JSON.parse(userInfo);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// ─── Auth ─────────────────────────────────────────────────────────────
export const registerUser  = (data)  => API.post('/auth/register', data);
export const loginUser     = (data)  => API.post('/auth/login', data);
export const getMe         = ()      => API.get('/auth/me');

// ─── Products ─────────────────────────────────────────────────────────
export const getProducts     = (params) => API.get('/products', { params });
export const getProductById  = (id)     => API.get(`/products/${id}`);
export const createProduct   = (data)   => API.post('/products', data);
export const updateProduct   = (id, data) => API.put(`/products/${id}`, data);
export const deleteProduct   = (id)     => API.delete(`/products/${id}`);

// ─── Cart ─────────────────────────────────────────────────────────────
export const getCart         = ()              => API.get('/cart');
export const addToCart       = (productId, quantity) => API.post('/cart/add', { productId, quantity });
export const updateCartItem  = (itemId, quantity)    => API.put(`/cart/${itemId}`, { quantity });
export const removeFromCart  = (itemId)        => API.delete(`/cart/${itemId}`);
export const clearCart       = ()              => API.delete('/cart/clear');

// ─── Orders ───────────────────────────────────────────────────────────
export const placeOrder      = (data) => API.post('/orders', data);
export const getOrders       = ()     => API.get('/orders');
export const updateOrderStatus = (id, status) => API.put(`/orders/${id}/status`, { status });

export default API;
