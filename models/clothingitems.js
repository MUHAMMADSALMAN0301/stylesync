// models/clothingItem.js
import mongoose from "mongoose";

const clothingItemSchema = new mongoose.Schema({
  name: String,
  category: String, // e.g. "shirt", "pants"
  color: String,
  imageUrl: String,
  pattern: String,
  material: String,
});

const ClothingItem = mongoose.model("ClothingItem", clothingItemSchema);
export default ClothingItem;
