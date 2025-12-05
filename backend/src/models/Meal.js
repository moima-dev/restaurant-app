const mongoose = require('mongoose');

const mealSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  availableDate: Date
});

module.exports = mongoose.model('Meal', mealSchema);
