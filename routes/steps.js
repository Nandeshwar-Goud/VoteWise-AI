const express = require('express');
const router = express.Router();
const { getRecommendations } = require('../services/recommendationService');

router.post('/', (req, res) => {
  try {
    const data = req.body;
    const steps = getRecommendations(data);
    
    res.json({ steps });
  } catch (error) {
    console.error('Error in steps API:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
