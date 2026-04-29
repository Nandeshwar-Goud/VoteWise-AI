const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');

// Load environment variables if present
dotenv.config();

const app = express();
const port = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(express.json()); // To parse JSON bodies

// Serve static frontend files
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.use('/api/readiness', require('./routes/readiness'));
app.use('/api/steps', require('./routes/steps'));
app.use('/api/chat', require('./routes/chat'));
app.use('/api/translate', require('./routes/translate'));

// Health check endpoint (Required for Cloud Run)
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

// SPA Catch-all: send any other route to index.html
// SPA Catch-all: send any other route to index.html
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
  console.log(`VoteWise AI server is running on port ${port}`);
});
