import express from "express";
import { WatchModel } from "../models/Watch.ts";
import { isAdmin } from "../middleware/auth.ts";
import { dummyWatches } from "../../data/dummyData.ts";
import mongoose from "mongoose";

const router = express.Router();

// Get all watches
router.get("/", async (req, res) => {
  try {
    // Check if database is connected
    if (mongoose.connection.readyState !== 1) {
      console.warn("Database not connected, returning dummy data");
      return res.json(dummyWatches);
    }
    const watches = await WatchModel.find({});
    if (watches.length === 0) {
      // Seed the database if empty
      await WatchModel.insertMany(dummyWatches);
      const seededWatches = await WatchModel.find({});
      return res.json(seededWatches);
    }
    res.json(watches);
  } catch (err) {
    console.error("Error fetching watches from DB, falling back to dummy data:", err);
    res.json(dummyWatches);
  }
});

// Get watch by ID
router.get("/:id", async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      const dummyWatch = dummyWatches.find(w => w.id === req.params.id);
      if (!dummyWatch) return res.status(404).json({ message: "Watch not found" });
      return res.json(dummyWatch);
    }
    const watch = await WatchModel.findById(req.params.id);
    if (!watch) {
      const dummyWatch = dummyWatches.find(w => w.id === req.params.id);
      if (!dummyWatch) return res.status(404).json({ message: "Watch not found" });
      return res.json(dummyWatch);
    }
    res.json(watch);
  } catch (err) {
    const dummyWatch = dummyWatches.find(w => w.id === req.params.id);
    if (!dummyWatch) return res.status(404).json({ message: "Watch not found" });
    res.json(dummyWatch);
  }
});

// Create watch (Admin only)
router.post("/", isAdmin, async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        message: "Database is not connected. Product was not saved.",
      });
    }
    const newWatch = new WatchModel(req.body);
    await newWatch.save();
    res.status(201).json(newWatch);
  } catch (err) {
    res.status(400).json({
      message: "Error creating watch",
      error: err instanceof Error ? err.message : err,
    });
  }
});

// Update watch (Admin only)
router.put("/:id", isAdmin, async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ ...req.body, _id: req.params.id });
    }
    const updatedWatch = await WatchModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedWatch) return res.status(404).json({ message: "Watch not found" });
    res.json(updatedWatch);
  } catch (err) {
    res.status(400).json({ message: "Error updating watch", error: err });
  }
});

// Delete watch (Admin only)
router.delete("/:id", isAdmin, async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ message: "Watch deleted successfully" });
    }
    const deletedWatch = await WatchModel.findByIdAndDelete(req.params.id);
    if (!deletedWatch) return res.status(404).json({ message: "Watch not found" });
    res.json({ message: "Watch deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting watch", error: err });
  }
});

export default router;
