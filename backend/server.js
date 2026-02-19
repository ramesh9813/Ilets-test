const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const sequelize = require('./src/config/database');

// Load env vars
dotenv.config({ path: path.join(__dirname, '.env') });

// Import models
const User = require('./src/models/User');
const Writing = require('./src/models/Writing');
const Reading = require('./src/models/Reading');
const Speaking = require('./src/models/Speaking');
const Listening = require('./src/models/Listening');

const authRoutes = require('./src/routes/authRoutes');
const testRoutes = require('./src/routes/testRoutes');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tests', testRoutes);

app.get('/', (req, res) => {
  res.send('Backend Server is running!');
});

// Database Sync
sequelize.sync({ force: false }) // set force: true to reset tables on restart
  .then(() => {
    console.log('Database synced successfully.');
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error('Unable to sync database:', err);
  });
