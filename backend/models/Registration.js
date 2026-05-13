const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: [true, 'Phone is required'],
    trim: true
  },
  event: {
    type: String,
    required: [true, 'Event is required'],
    enum: ['Tech Conference 2025', 'Web Dev Workshop', 'AI Summit', 'Cloud Computing Bootcamp', 'Hackathon 2025']
  },
  college: {
    type: String,
    trim: true,
    default: ''
  },
  message: {
    type: String,
    trim: true,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('Registration', registrationSchema);
