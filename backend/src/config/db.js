import mongoose from "mongoose";

export const connectDB = async () => {
  const mongoUri = process.env.MONGO_URL;
  if (!mongoUri) {
    throw new Error("MONGO_URL is not set in the backend environment.");
  }

  await mongoose.connect(mongoUri);
  console.log("MongoDB connected successfully.");
};