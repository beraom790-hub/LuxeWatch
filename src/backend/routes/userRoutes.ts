import express from "express";
import { UserModel } from "../models/User.ts";
import bcrypt from "bcryptjs";
import { isAdmin } from "../middleware/auth.ts";
import { dummyUsers } from "../../data/dummyData.ts";
import mongoose from "mongoose";

const router = express.Router();

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    if (mongoose.connection.readyState !== 1) {
      const dummyUser = dummyUsers.find(u => u.email === email);
      if (dummyUser) {
        return res.json({ ...dummyUser, _id: dummyUser.id, role: "user" });
      }
      return res.status(401).json({ message: "Invalid email or password (DB offline)" });
    }
    const user = await UserModel.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Error logging in", error: err });
  }
});

// Register
router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(201).json({ _id: `u${Date.now()}`, name, email, role: "user" });
    }
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new UserModel({ name, email, password: hashedPassword });
    await newUser.save();
    res.status(201).json(newUser);
  } catch (err) {
    res.status(400).json({ message: "Error registering user", error: err });
  }
});

// Get all users (Admin only)
router.get("/", isAdmin, async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json(dummyUsers);
    }
    const users = await UserModel.find({});
    res.json(users);
  } catch (err) {
    res.json(dummyUsers);
  }
});

export default router;
