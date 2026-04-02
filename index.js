const express = require('express');
const cors = require('cors');
const pool = require('./db');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.get('/', async (req, res) => {
  try {
    // Basic database connection test
    const [rows] = await pool.query('SELECT 1 as test');
    res.json({
      status: 'success',
      message: 'Server is running and database is connected.',
      database_test: rows[0]
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Server is running, but database connection failed.',
      error: error.message
    });
  }
});

// Start server
app.listen(port, () => {
  console.log(`Server is listening on http://localhost:${port}`);
  
  // Proactive database connection test on startup
  pool.getConnection()
    .then((connection) => {
      console.log('Successfully connected to the database.');
      connection.release();
    })
    .catch((err) => {
      console.error('Initial database connection test failed:', err.message);
    });
});
