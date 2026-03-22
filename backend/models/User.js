const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ['host', 'student', 'teacher', 'guest'],
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  moodleId: {
    type: String,
  },
  password: {
    type: String,
  },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
