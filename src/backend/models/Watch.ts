import mongoose from "mongoose";

const watchSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  price: { type: Number, required: true },
  discount: { type: Number },
  category: { type: String, required: true },
  image: { type: String, required: true },
  description: { type: String, required: true },
  specs: {
    caseSize: String,
    movement: String,
    waterResistance: String,
    material: String,
  },
  rating: { type: Number, default: 0 },
  reviews: { type: Number, default: 0 },
  stock: { type: Number, required: true },
}, { timestamps: true });

export const WatchModel = mongoose.model("Watch", watchSchema);
