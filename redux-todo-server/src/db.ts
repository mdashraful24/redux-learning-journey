import mongoose from 'mongoose';

export async function connectDB() {
  const mongoUrl =
    process.env.MONGODB_URL ??
    process.env.MONGODB_URI ??
    'mongodb://localhost:27017/redux_todo';

  await mongoose.connect(mongoUrl);
}
