const express = require('express');
const Order = require('../models/Order');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/role');
const router = express.Router();

// Middleware to protect all host routes
router.use(auth);
router.use(roleCheck(['host']));

// @route GET /api/host/orders
// @desc Get all orders
router.get('/orders', async (req, res) => {
  try {
    const orders = await Order.find().populate('userId', 'email role moodleId').sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// @route PUT /api/host/orders/:id/status
// @desc Update order status
router.put('/orders/:id/status', async (req, res) => {
  const { status } = req.body;
  if (!['Preparing', 'Ready', 'Completed'].includes(status)) {
    return res.status(400).json({ msg: 'Invalid status' });
  }

  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ msg: 'Order not found' });

    order.status = status;
    await order.save();
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
});

// @route GET /api/host/profit
// @desc Get profit details (today's revenue and order count)
router.get('/profit', async (req, res) => {
  try {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const todayOrders = await Order.find({
      createdAt: { $gte: startOfDay, $lte: endOfDay }
    });

    const totalRevenue = todayOrders.reduce((acc, order) => acc + order.totalAmount, 0);

    res.json({
      totalOrders: todayOrders.length,
      totalRevenue
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error fetching profit stats' });
  }
});

module.exports = router;
