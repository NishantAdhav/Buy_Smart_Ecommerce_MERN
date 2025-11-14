const express = require('express');
const router = express.Router();
const Order = require('../models/orders');

// GET /api/orders/:email  â†’ order history by customer
router.get('/:email', async (req, res) => {
  try {
    const orders = await Order.find({ customerEmail: req.params.email }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching orders', error: err.message });
  }
});

// GET /api/orders (admin - view all)
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching all orders', error: err.message });
  }
});

// POST /api/orders  â†’ create
router.post('/', async (req, res) => {
  try {
    const { orderId, customerName, customerEmail, totalAmount, products } = req.body;
    const order = await Order.create({ orderId, customerName, customerEmail, totalAmount, products });
    res.status(201).json({ message: 'Order saved successfully', order });
  } catch (error) {
    res.status(500).json({ message: 'Error saving order', error: error.message });
  }
});

module.exports=router;