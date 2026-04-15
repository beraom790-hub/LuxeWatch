import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [
    {
      watch: { type: mongoose.Schema.Types.ObjectId, ref: "Watch", required: true },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true },
    },
  ],
  total: { type: Number, required: true },
  status: { type: String, enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"], default: "Pending" },
  date: { type: Date, default: Date.now },
}, { timestamps: true });

export const OrderModel = mongoose.model("Order", orderSchema);
