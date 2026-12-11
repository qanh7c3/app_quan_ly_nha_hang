if (!process.env.MONGODB_URI) {
  require('dotenv').config();
}
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const apiRoutes = require('./routes/api');

const app = express();

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    system: 'Cloud Restaurant Management API',
    timestamp: new Date().toISOString()
  });
});

app.use('/api', async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Database connection error: ' + err.message
    });
  }
});

app.use('/api', apiRoutes);

app.get('/', (req, res) => {
  res.json({
    status: 'online',
    system: 'Cloud Restaurant Management API',
    timestamp: new Date().toISOString()
  });
});

module.exports = app;
