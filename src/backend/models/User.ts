import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  registered: { type: Date, default: Date.now },
  orders: { type: Number, default: 0 },
}, { timestamps: true });

export const UserModel = mongoose.model("User", userSchema);
