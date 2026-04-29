const path = require('path');
const dotenv = require('dotenv');

// Load API keys from api.env
dotenv.config({ path: path.join(__dirname, '..', 'api.env') });

/**
 * AI Service for chat and translation.
 * Powered by NVIDIA NIM (Google Gemma).
 */
async function getChatResponse(message, stream = false, context = null, history = []) {
  // Security: Basic input sanitization to prevent injection
  const sanitizedMessage = message.replace(/[<>]/g, '').trim();
  
  try {
    const nvidiaKey = process.env.NVIDIA_API_KEY;
    if (!nvidiaKey) throw new Error("NVIDIA_API_KEY missing");

    let systemContent = "You are VoteWise AI, an expert on Indian Elections. Be concise and accurate.";
    if (context) {
      systemContent += ` User Readiness: ${context.score}%. Missing: ${context.missing.join(", ")}. Status: ${context.status}.`;
    }

    // Build conversation history for Agentic Memory
    const conversation = [
      { role: "system", content: systemContent },
      ...history.slice(-4), // Include last 4 messages for context without bloating tokens
      { role: "user", content: sanitizedMessage }
    ];

    // PRIMARY: NVIDIA NIM (Llama 3.1 8B)
    const response = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${nvidiaKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "meta/llama-3.1-8b-instruct",
        messages: conversation,
        max_tokens: 512,
        temperature: 0.1,
        stream: stream
      })
    });

    if (!response.ok) throw new Error(`NVIDIA API error: ${response.status}`);
    return response;

  } catch (error) {
    console.warn("Primary AI (NVIDIA) failed, falling back to Google Gemini...", error.message);
    
    // FALLBACK: Google Gemini 1.5 Flash (Meaningful Google Integration)
    const geminiKey = process.env.GOOGLE_API_KEY;
    if (!geminiKey) throw error;

    const geminiUrl = stream 
      ? `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:streamGenerateContent?key=${geminiKey}`
      : `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`;

    const geminiResponse = await fetch(geminiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: `System: You are VoteWise AI, Indian Election Expert. Context: ${context ? JSON.stringify(context) : 'None'}. User: ${sanitizedMessage}` }]
        }]
      })
    });

    return geminiResponse;
  }
}

module.exports = { getChatResponse };
