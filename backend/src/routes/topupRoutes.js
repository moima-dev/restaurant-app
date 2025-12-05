const express = require('express');
const Topup = require('../models/Topup');
const User = require('../models/User'); // important pour le populate
const router = express.Router();

// HR: create topup
router.post('/', async (req, res) => {
  const topup = await Topup.create(req.body);
  res.status(201).json(topup);
});

// HR: list topups
router.get('/', async (req, res) => {
  const topups = await Topup.find().populate('employee');
  res.json(topups);
});

module.exports = router;
