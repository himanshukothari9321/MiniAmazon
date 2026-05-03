import { createContext, useContext, useState, useEffect } from 'react';
import { getCart, addToCart, updateCartItem, removeFromCart, clearCart } from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { userInfo } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);

  // Fetch cart when user logs in
  useEffect(() => {
    if (userInfo) {
      fetchCart();
    } else {
      setCart({ items: [] });
    }
  }, [userInfo]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const { data } = await getCart();
      setCart(data || { items: [] });
    } catch (err) {
      console.error('Cart fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const addItem = async (productId, quantity = 1) => {
    const { data } = await addToCart(productId, quantity);
    setCart(data);
  };

  const updateItem = async (itemId, quantity) => {
    const { data } = await updateCartItem(itemId, quantity);
    setCart(data);
  };

  const removeItem = async (itemId) => {
    const { data } = await removeFromCart(itemId);
    setCart(data);
  };

  const clearAll = async () => {
    await clearCart();
    setCart({ items: [] });
  };

  // Derived values
  const cartCount = cart.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;
  const cartTotal = cart.items?.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  ) || 0;

  return (
    <CartContext.Provider
      value={{ cart, loading, cartCount, cartTotal, addItem, updateItem, removeItem, clearAll, fetchCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
