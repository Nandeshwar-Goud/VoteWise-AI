const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');

router.post('/', async (req, res) => {
  try {
    const { text, targetLang } = req.body;

    if (!text || !targetLang) {
      return res.status(400).json({ error: 'Text and target language are required.' });
    }

    // Call the NVIDIA-powered AI service
    const prompt = `Translate the following text into ${targetLang}. Only provide the translated text, nothing else:\n\n"${text}"`;
    const response = await aiService.getChatResponse(prompt, false);
    const data = await response.json();
    
    // NVIDIA response structure
    const translatedText = data.choices[0].message.content.trim();
    res.json({ translatedText });
  } catch (error) {
    console.error('Translation error:', error);
    res.status(500).json({ error: 'Internal server error during translation.' });
  }
});

module.exports = router;
