import express from "express";
import { OrderModel } from "../models/Order.ts";
import { WatchModel } from "../models/Watch.ts";
import { isAdmin } from "../middleware/auth.ts";
import { dummyOrders } from "../../data/dummyData.ts";
import mongoose from "mongoose";

const router = express.Router();

// Create order
router.post("/", async (req, res) => {
  const { customer, items, total } = req.body;
  try {
    if (mongoose.connection.readyState !== 1) {
      const newOrder = { _id: `ord${Date.now()}`, customer, items, total, status: "Pending", createdAt: new Date() };
      (req as any).io.emit("newOrder", newOrder);
      return res.status(201).json(newOrder);
    }
    const newOrder = new OrderModel({ customer, items, total });
    await newOrder.save();

    // Update stock for each item
    for (const item of items) {
      await WatchModel.findByIdAndUpdate(item.watch, { $inc: { stock: -item.quantity } });
    }

    // Emit newOrder event
    (req as any).io.emit("newOrder", newOrder);

    res.status(201).json(newOrder);
  } catch (err) {
    res.status(400).json({ message: "Error creating order", error: err });
  }
});

// Get all orders (Admin only)
router.get("/", isAdmin, async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json(dummyOrders);
    }
    const orders = await OrderModel.find({}).populate("customer").populate("items.watch");
    res.json(orders);
  } catch (err) {
    res.json(dummyOrders);
  }
});

// Get orders for a specific user
router.get("/user/:userId", async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json([]);
    }
    const orders = await OrderModel.find({ customer: req.params.userId }).populate("items.watch");
    res.json(orders);
  } catch (err) {
    res.json([]);
  }
});

// Update order status (Admin only)
router.put("/:id/status", isAdmin, async (req, res) => {
  const { status } = req.body;
  try {
    if (mongoose.connection.readyState !== 1) {
      const updatedOrder = { _id: req.params.id, status, updatedAt: new Date() };
      (req as any).io.emit("orderStatusUpdated", updatedOrder);
      return res.json(updatedOrder);
    }
    const updatedOrder = await OrderModel.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!updatedOrder) return res.status(404).json({ message: "Order not found" });

    // Emit orderStatusUpdated event
    (req as any).io.emit("orderStatusUpdated", updatedOrder);

    res.json(updatedOrder);
  } catch (err) {
    res.status(400).json({ message: "Error updating order status", error: err });
  }
});

export default router;
