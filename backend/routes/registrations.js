const express = require('express');
const router  = express.Router();
const Registration = require('../models/Registration');

// ── CREATE  POST /api/registrations ─────────────────────
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, event, college, message } = req.body;

    // basic validation
    if (!name || !email || !phone || !event) {
      return res.status(400).json({ success: false, message: 'Name, email, phone and event are required.' });
    }

    const registration = await Registration.create({ name, email, phone, event, college, message });
    res.status(201).json({ success: true, data: registration });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── READ ALL  GET /api/registrations ────────────────────
router.get('/', async (req, res) => {
  try {
    const registrations = await Registration.find().sort({ createdAt: -1 });
    res.json({ success: true, count: registrations.length, data: registrations });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── READ ONE  GET /api/registrations/:id ────────────────
router.get('/:id', async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);
    if (!registration) {
      return res.status(404).json({ success: false, message: 'Registration not found.' });
    }
    res.json({ success: true, data: registration });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── UPDATE  PUT /api/registrations/:id ──────────────────
router.put('/:id', async (req, res) => {
  try {
    const registration = await Registration.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!registration) {
      return res.status(404).json({ success: false, message: 'Registration not found.' });
    }
    res.json({ success: true, data: registration });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── DELETE  DELETE /api/registrations/:id ───────────────
router.delete('/:id', async (req, res) => {
  try {
    const registration = await Registration.findByIdAndDelete(req.params.id);
    if (!registration) {
      return res.status(404).json({ success: false, message: 'Registration not found.' });
    }
    res.json({ success: true, message: 'Registration deleted successfully.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
