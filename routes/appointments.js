const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');

// Get all appointments
router.get('/', async (req, res) => {
  try {
    const { userId } = req.query;
    const filter = userId ? { userId } : {};
    const appointments = await Appointment.find(filter).sort({ date: -1, time: -1 });
    res.json(appointments);
  } catch (error) {
    console.error('Error fetching appointments:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get appointment by ID
router.get('/:id', async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }
    res.json(appointment);
  } catch (error) {
    console.error('Error fetching appointment:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create a new appointment
router.post('/', async (req, res) => {
  try {
    const { userId, name, email, phone, service, date, time, status, address } = req.body;
    
    console.log('Creating appointment with data:', req.body);
    
    const newAppointment = new Appointment({
      userId,
      name,
      email,
      phone,
      service,
      date,
      time,
      status,
      address
    });
    
    const savedAppointment = await newAppointment.save();
    res.status(201).json(savedAppointment);
  } catch (error) {
    console.error('Error creating appointment:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update appointment status
router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    
    // Validate status
    if (!status || !['Completed', 'Incomplete', 'Confirmed', 'Cancelled', 'Pending'].includes(status)) {
      return res.status(400).json({ 
        message: 'Invalid status value. Status must be one of: Completed, Incomplete, Confirmed, Cancelled, Pending' 
      });
    }
    
    // Use direct MongoDB update to avoid Mongoose validation issues
    const updatedAppointment = await Appointment.updateOne(
      { _id: req.params.id },
      { $set: { status: status } }
    );
    
    if (updatedAppointment.nModified === 0) {
      return res.status(404).json({ message: 'Appointment not found' });
    }
    
    // Fetch the updated document to return it
    const appointment = await Appointment.findById(req.params.id);
    res.json(appointment);
  } catch (error) {
    console.error('Error updating appointment:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;