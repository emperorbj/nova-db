import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

console.log("Connecting to the database...", process.env.MONGODB_URI);
export const connectToDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI as string);
  }
  catch (error) {
    console.error("Error connecting to the database:", error);
    process.exit(1);
    }
};