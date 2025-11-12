// models/outfit.js
import mongoose from "mongoose";

const outfitSchema = new mongoose.Schema({
  items: [{ type: mongoose.Schema.Types.ObjectId, ref: "ClothingItem" }],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  rating: Number,
  recommendedFor: String, // e.g. "party", "casual"
});

const Outfit = mongoose.model("Outfit", outfitSchema);
export default Outfit;
