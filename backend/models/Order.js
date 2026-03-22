const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  userType: {
    type: String,
    enum: ['host', 'student', 'teacher', 'guest'],
  },
  items: [{
    name: String,
    qty: Number,
    price: Number
  }],
  totalAmount: {
    type: Number,
    required: true
  },
  tokenNumber: {
    type: String,
    required: true,
    unique: true
  },
  status: {
    type: String,
    enum: ['Preparing', 'Ready', 'Completed'],
    default: 'Preparing'
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
