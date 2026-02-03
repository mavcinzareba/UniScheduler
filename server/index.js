const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
console.log('JWT_SECRET loaded:', !!process.env.JWT_SECRET);
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());


app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/rooms', require('./routes/roomRoutes'));
app.use('/api/reservations', require('./routes/reservationRoutes'));


const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/unischeduler');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

app.get('/', (req, res) => {
  res.send('UniScheduler API is running...');
});


const seedUsers = require('./seeder');

connectDB().then(async () => {
  await seedUsers();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});