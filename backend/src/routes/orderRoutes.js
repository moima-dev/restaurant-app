const express = require('express');
const Order = require('../models/Order');
const router = express.Router();

// Employee: create order
router.post('/', async (req, res) => {
  const order = await Order.create(req.body);
  res.status(201).json(order);
});

// Employee: list his orders
router.get('/by-employee/:employeeId', async (req, res) => {
  const orders = await Order.find({ employee: req.params.employeeId })
    .populate('meal');
  res.json(orders);
});

// Restaurant: list today's orders
router.get('/today', async (req, res) => {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  const orders = await Order.find({ createdAt: { $gte: start, $lte: end } })
    .populate('employee')
    .populate('meal');
  res.json(orders);
});

module.exports = router;
