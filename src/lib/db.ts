import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(
      process.env.DB_CONNECTION_SECRET!
    );
    console.log("MongoDB Connected");
  } catch (error) {
    console.log("DB ERROR:", error);
  }
};