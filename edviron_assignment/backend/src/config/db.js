
import mongoose from 'mongoose';

export async function connectDB(uri) {
  if (!uri) {
    throw new Error('MONGODB_URI is missing. Set it in your .env file.');
  }

  mongoose.set('strictQuery', true); // avoid warnings
  await mongoose.connect(uri, { autoIndex: true });

  console.log('Connected to MongoDB');
}
