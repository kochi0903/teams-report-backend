const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/database');

// Import routes
const authRoutes = require('./routes/auth');
// const userRoutes = require('./routes/users');
// const batchRoutes = require('./routes/batches');
// const attendanceRoutes = require('./routes/attendance');
// const timetableRoutes = require('./routes/timetable');
// const scoreRoutes = require('./routes/scores');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// ============================================
// MIDDLEWARE
// ============================================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/auth', authRoutes);
// app.use('/api/users', userRoutes);
// app.use('/api/batches', batchRoutes);
// app.use('/api/attendance', attendanceRoutes);
// app.use('/api/timetable', timetableRoutes);
// app.use('/api/scores', scoreRoutes);

// Health check route
app.get('/api', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() });
});


connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}).catch((error) => {
  console.error('Failed to connect to the database:', error);
});