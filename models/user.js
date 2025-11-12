// models/user.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  preferences: {
    style: String,
    color: String,
    gender: String,
  },
  savedOutfits: [{ type: mongoose.Schema.Types.ObjectId, ref: "Outfit" }],
});

const User = mongoose.model("User", userSchema);
export default User;
