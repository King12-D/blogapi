import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL!);
    console.log("Database connection established✅");
  } catch (error) {
    console.error("Error connecting to database");
    process.exit(1);
  }
};

export default connectDB;
