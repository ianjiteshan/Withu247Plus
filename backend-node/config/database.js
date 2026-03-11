import mongoose from 'mongoose';
import logger from '../utils/logger.js';

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/withu247-plus';

    await mongoose.connect(mongoURI);

    logger.info('MongoDB connected successfully');
    return mongoose.connection;
  } catch (error) {
    logger.error('MongoDB connection failed:', error.message);
    // Don't exit — let the server start even without DB for development
    logger.warn('Server will continue without database. Some features will be unavailable.');
    return null;
  }
};

export default connectDB;
