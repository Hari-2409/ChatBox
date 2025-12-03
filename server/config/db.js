import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("your-mongodb-url");
    console.log("MongoDB Connected");
  } catch (err) {
    console.log("DB Error:", err);
  }
};

export default connectDB;
