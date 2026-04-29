const express = require('express');
const router = express.Router();
const { calculateReadiness } = require('../services/scoringService');

router.post('/', (req, res) => {
  try {
    const data = req.body;
    // Basic validation
    if (typeof data.age !== 'number') {
      return res.status(400).json({ error: 'Age must be a number' });
    }

    const result = calculateReadiness(data);
    res.json(result);
  } catch (error) {
    console.error('Error in readiness API:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
