// Order routes
const express = require('express');
const router = express.Router();
const { placeOrder, getOrders, updateOrderStatus } = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/auth');

router.post('/', protect, placeOrder);
router.get('/', protect, getOrders);
router.put('/:id/status', protect, adminOnly, updateOrderStatus);

module.exports = router;
