const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // MongoDB Atlas optimized connection string
    const mongoURI = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://localhost:27017/ecosphere';
    
    // Enhanced connection options for MongoDB Atlas
    const options = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      maxPoolSize: 10, // Maintain up to 10 socket connections
      serverSelectionTimeoutMS: 5000, // Keep trying to send operations for 5 seconds
      socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
      bufferCommands: false, // Disable mongoose buffering
      retryWrites: true, // Enable retryable writes for Atlas
      w: 'majority', // Write concern for better consistency
      readPreference: 'primaryPreferred', // Read preference for better performance
    };

    const conn = await mongoose.connect(mongoURI, options);

    console.log(`🌍 MongoDB Atlas Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
    console.log(`🔒 Connection State: ${conn.connection.readyState}`);
    
    // Handle connection events
    mongoose.connection.on('error', (err) => {
      console.error('❌ MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('📊 MongoDB disconnected');
      // Attempt reconnection
      setTimeout(() => {
        console.log('🔄 Attempting to reconnect to MongoDB...');
        connectDB();
      }, 5000);
    });

    mongoose.connection.on('reconnected', () => {
      console.log('✅ MongoDB reconnected successfully');
    });

    // Graceful shutdown
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('📊 MongoDB connection closed through app termination');
      process.exit(0);
    });

    // Handle process termination
    process.on('SIGTERM', async () => {
      await mongoose.connection.close();
      console.log('📊 MongoDB connection closed through process termination');
      process.exit(0);
    });

  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    console.error('💡 Make sure your MongoDB Atlas connection string is correct');
    console.error('🔧 Check if your IP is whitelisted in MongoDB Atlas');
    process.exit(1);
  }
};

module.exports = connectDB;