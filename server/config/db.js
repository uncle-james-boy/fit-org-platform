import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // Connection options for reliability & cloud readiness
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // These are default in newer mongoose, but explicit is better for engineering docs
      retryWrites: true,
      w: 'majority'
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    // Exit process with failure (1) if DB fails in production
    process.exit(1);
  }
};

export default connectDB;