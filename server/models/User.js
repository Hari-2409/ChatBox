import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: String,
  password: String,
  friends: [String]   // store friend usernames
});

export default mongoose.model("User", userSchema);
