// Order controller - handles order placement and retrieval
const Order = require('../models/Order');
const Cart = require('../models/Cart');

/**
 * @route   POST /api/orders
 * @desc    Place an order from current cart contents
 * @access  Private
 */
const placeOrder = async (req, res) => {
  try {
    // Get user's cart with populated product data
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Your cart is empty' });
    }

    // Build order products array with snapshot of current prices
    const orderProducts = cart.items.map((item) => ({
      product: item.product._id,
      name: item.product.name,
      image: item.product.image,
      price: item.product.price,
      quantity: item.quantity,
    }));

    // Calculate total price
    const totalPrice = orderProducts.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const shippingAddress = req.body.shippingAddress || 'Default Address';

    // Create the order
    const order = await Order.create({
      user: req.user._id,
      products: orderProducts,
      totalPrice: parseFloat(totalPrice.toFixed(2)),
      shippingAddress,
    });

    // Clear the cart after successful order
    cart.items = [];
    await cart.save();

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @route   GET /api/orders
 * @desc    Get orders for logged-in user (or all orders for admin)
 * @access  Private
 */
const getOrders = async (req, res) => {
  try {
    let orders;
    if (req.user.isAdmin) {
      // Admin sees all orders with user info
      orders = await Order.find()
        .populate('user', 'name email')
        .sort({ createdAt: -1 });
    } else {
      // Regular user sees own orders only
      orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    }
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @route   PUT /api/orders/:id/status
 * @desc    Update order status (admin only)
 * @access  Private/Admin
 */
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { placeOrder, getOrders, updateOrderStatus };
