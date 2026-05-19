import mongoose from "mongoose";
import ApiError from "../utils/ApiError.js";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully!");
  } catch (error) {
    console.error("Couldn't connect to the database.", error);
    throw new ApiError("Couldn't connect to the database.", 500);
  }
};
