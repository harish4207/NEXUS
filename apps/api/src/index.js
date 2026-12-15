// 1. Load settings from the .env file (like PORT)
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();                                  // 1. create the app
app.use(cors({ origin: 'http://localhost:5173' })); 
// 3. A route: when someone sends GET /health, run this function
app.get('/health', (req, res) => {
  const dbUp = mongoose.connection.readyState === 1; // 1 = connected
  res.status(dbUp ? 200 : 503).json({
    status: dbUp ? 'ok' : 'degraded',
    db: dbUp ? 'up' : 'down',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});
// 4. Any other URL → a clean 404 in JSON (like GitHub's!)
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});
mongoose.connection.on('connected',    () => console.log('✅ MongoDB connected'));
mongoose.connection.on('disconnected', () => console.log('⚠️  MongoDB disconnected'));

mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 })
  .catch(err => console.error('❌ MongoDB connection failed:', err.message));

// 5. Start listening for requests on a port
const PORT = process.env.PORT || 3000;
app.listen(PORT, (err) => {
  if (err) {
    console.error(`❌ Could not start on port ${PORT}: ${err.message}`);
    process.exit(1);
  }
  console.log(`NEXUS API running on http://localhost:${PORT}`);
});