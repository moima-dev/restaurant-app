const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  employee: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  meal: { type: mongoose.Schema.Types.ObjectId, ref: 'Meal' },
  quantity: { type: Number, default: 1 },
  createdAt: { type: Date, default: Date.now },
  rating: { type: Number, min: 1, max: 5 },
  comment: String
});

module.exports = mongoose.model('Order', orderSchema);
