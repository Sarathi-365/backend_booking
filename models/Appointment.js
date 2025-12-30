const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required for new appointments']
  },
  name: {
    type: String,
    required: [true, 'Name is required']
  },
  email: {
    type: String,
    required: [true, 'Email is required']
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required']
  },
  service: {
    type: String,
    required: [true, 'Service is required']
  },
  date: {
    type: String,
    required: [true, 'Date is required']
  },
  time: {
    type: String,
    required: [true, 'Time is required']
  },
  status: {
    type: String,
    enum: ['Completed', 'Incomplete', 'Confirmed', 'Cancelled', 'Pending'],
    default: 'Confirmed'
  },
  address: {
    street: String,
    city: String,
    state: String,
    zip: String,
    country: String
  }
}, {
  timestamps: true
});

// Make userId optional for updates
appointmentSchema.pre('findOneAndUpdate', function() {
  // If userId is not being updated, remove it from the update operation
  if (this.getUpdate().$set && !this.getUpdate().$set.userId) {
    delete this.getUpdate().$set.userId;
  }
});

const Appointment = mongoose.model('Appointment', appointmentSchema);

module.exports = Appointment;