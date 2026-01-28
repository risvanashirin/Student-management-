
import express from 'express';
import path from 'path';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import methodOverride from 'method-override';
import { config } from 'dotenv';

import studentRoutes from './routes/studentRoutes'
import { errorHandler } from './middleware/errorHandler';

// Load environment variables
config()
const app=express()

// / Connect to MongoDB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/student-management';
mongoose.connect(MONGO_URI)
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('Failed to connect to MongoDB:', err));


// Set up middleware
  app.use(bodyParser.json());
  app.use(bodyParser.urlencoded({ extended: true }));
  app.use(methodOverride('_method'));
  app.use(express.static(path.join(__dirname, '../public')));

// Set up view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

// Routes
app.use('/', studentRoutes);

// Error handling middleware
app.use(errorHandler);

const PORT=process.env.PORT||3000
// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});




