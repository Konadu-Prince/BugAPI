import express from 'express';
import bugRoutes from './routes/bugRoutes.js';
import dotenv from 'dotenv';
import connectDB from './config/dbConnect.js';

dotenv.config();
const app = express();

// Database connection
connectDB(); 

// Middleware
app.use(express.json());

// Routes
app.use('/api/bugs', bugRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});