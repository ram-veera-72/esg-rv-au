const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../config/db');
const auth = require('../middleware/auth');

const EMISSIONS_FILE = 'emissions.json';

// Get all emissions for a user
router.get('/', auth, async (req, res) => {
  try {
    const emissions = await readData(EMISSIONS_FILE);
    const userEmissions = emissions.filter((emission) => emission.user_id === req.user.id);
    res.json(userEmissions);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Add a new emission
router.post('/', auth, async (req, res) => {
  try {
    const {
      fuel_type,
      quantity,
      cost,
      scope,
      category,
      reporting_period
    } = req.body;

    const emissions = await readData(EMISSIONS_FILE);
    const newEmission = {
      id: emissions.length + 1,
      user_id: req.user.id,
      fuel_type,
      quantity,
      cost,
      scope,
      category,
      reporting_period,
      created_at: new Date().toISOString(),
    };

    emissions.push(newEmission);
    await writeData(EMISSIONS_FILE, emissions);

    res.json(newEmission);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
