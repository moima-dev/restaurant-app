const express = require('express');
const Meal = require('../models/Meal');
const router = express.Router();

// GET all meals
router.get('/', async (req, res) => {
  const meals = await Meal.find();
  res.json(meals);
});

// Create meal (restaurant)
router.post('/', async (req, res) => {
  const meal = await Meal.create(req.body);
  res.status(201).json(meal);
});

module.exports = router;
