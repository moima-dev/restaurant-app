const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  role: { type: String, enum: ['EMPLOYEE', 'RESTAURANT', 'HR'], required: true },
  balance: { type: Number, default: 0 }
});

module.exports = mongoose.model('User', userSchema);
