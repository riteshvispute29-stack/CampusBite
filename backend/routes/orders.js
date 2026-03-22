const express = require('express');
const Order = require('../models/Order');
const auth = require('../middleware/auth');
const router = express.Router();

// Generate Token Number Function
const generateTokenNumber = () => {
  return Math.floor(1000 + Math.random() * 9000).toString(); // 4 digits
};

// @route POST /api/orders
// @desc Place a new order
router.post('/', auth, async (req, res) => {
  const { items, totalAmount } = req.body;
  if (!items || items.length === 0) {
    return res.status(400).json({ msg: 'No order items' });
  }

  try {
    const tokenNumber = generateTokenNumber();
    const order = new Order({
      userId: req.user.id,
      userType: req.user.role,
      items,
      totalAmount,
      tokenNumber,
      status: 'Preparing'
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error placing order' });
  }
});

// @route GET /api/orders/user
// @desc Get orders for the logged-in user
router.get('/user', auth, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error fetching orders' });
  }
});

module.exports = router;
