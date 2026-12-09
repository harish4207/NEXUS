// 1. Load settings from the .env file (like PORT)
require('dotenv').config();

// 2. Import Express and create the app
const express = require('express');
const app = express();

// 3. A route: when someone sends GET /health, run this function
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),           // seconds since the server started
    timestamp: new Date().toISOString() // current time
  });
});

// 4. Any other URL → a clean 404 in JSON (like GitHub's!)
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// 5. Start listening for requests on a port
const PORT = process.env.PORT || 3000;
app.listen(PORT, (err) => {
  if (err) {
    console.error(`❌ Could not start on port ${PORT}: ${err.message}`);
    process.exit(1);
  }
  console.log(`NEXUS API running on http://localhost:${PORT}`);
});