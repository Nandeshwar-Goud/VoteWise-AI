const express = require('express');
const router = express.Router();
const { getChatResponse } = require('../services/aiService');

router.post('/', async (req, res) => {
  try {
    const { message, context, history } = req.body;
    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'Message is required and must be a string' });
    }

    const response = await getChatResponse(message, true, context, history || []);
    
    // Set headers for streaming
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    // Convert Web Stream to Node Stream and pipe to client
    const { Readable } = require('stream');
    Readable.fromWeb(response.body).pipe(res);
  } catch (error) {
    console.error('Error in chat API:', error);
    res.status(500).end();
  }
});

module.exports = router;
