import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import { WatchModel } from "./models/Watch.ts";
import { UserModel } from "./models/User.ts";
import { dummyWatches } from "../data/dummyData.ts";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/luxewatch";

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB for seeding");

    // Clear existing data
    await WatchModel.deleteMany({});
    console.log("Cleared existing watches");

    // Insert watches
    const watchesToInsert = dummyWatches.map(({ id, ...rest }) => rest);
    await WatchModel.insertMany(watchesToInsert);
    console.log(`Inserted ${watchesToInsert.length} watches`);

    // Create admin user
    const adminExists = await UserModel.findOne({ email: "admin@luxewatch.com" });
    if (!adminExists) {
      const hashedPassword = await bcrypt.hash("admin123", 10);
      await UserModel.create({
        name: "Admin User",
        email: "admin@luxewatch.com",
        password: hashedPassword,
        role: "admin"
      });
      console.log("Admin user created: admin@luxewatch.com / admin123");
    } else {
      console.log("Admin user already exists");
    }

    await mongoose.disconnect();
    console.log("Seeding complete");
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
}

seed();
