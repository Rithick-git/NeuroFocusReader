import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/neurofocus'

export default async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI)
    console.log("✅ MongoDB Connected Successfully!");
  } catch (error) {
    console.error('MongoDB connection attempt failed. Check MONGO_URI, Atlas credentials, and your Atlas IP whitelist.')
    throw error
  }
}
