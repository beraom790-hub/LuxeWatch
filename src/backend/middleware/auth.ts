import { Request, Response, NextFunction } from "express";
import { UserModel } from "../models/User.ts";
import mongoose from "mongoose";

export const isAdmin = async (req: Request, res: Response, next: NextFunction) => {
  const userId = req.headers["user-id"]; // In a real app, this would be from a JWT token

  if (!userId) {
    return res.status(401).json({ message: "Authentication required" });
  }

  if (userId === "admin-id") {
    return next();
  }

  try {
    if (mongoose.connection.readyState !== 1) {
      // If DB is offline and it's not the hardcoded admin, deny access
      return res.status(403).json({ message: "Access denied. Admin only." });
    }

    const user = await UserModel.findById(userId);
    if (!user || user.role !== "admin") {
      return res.status(403).json({ message: "Access denied. Admin only." });
    }
    next();
  } catch (error) {
    res.status(500).json({ message: "Error verifying admin status", error });
  }
};
