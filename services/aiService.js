const path = require('path');
const dotenv = require('dotenv');

// Load API keys from api.env
dotenv.config({ path: path.join(__dirname, '..', 'api.env') });

/**
 * AI Service for chat and translation.
 * Powered by NVIDIA NIM (Google Gemma).
 */
async function getChatResponse(message, stream = false) {
  try {
    const apiKey = process.env.NVIDIA_API_KEY;
    if (!apiKey) throw new Error("NVIDIA_API_KEY missing");

    const response = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "meta/llama-3.1-8b-instruct",
        messages: [
          { role: "system", content: "You are VoteWise AI, an expert on Indian Elections. Be concise and accurate." },
          { role: "user", content: message }
        ],
        max_tokens: 512,
        temperature: 0.1,
        stream: stream
      })
    });

    return response;
  } catch (error) {
    console.error("NVIDIA API Error:", error);
    throw error;
  }
}

module.exports = { getChatResponse };
