import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";

import User from "./models/user.model.js";
import Financial from "./models/financial.model.js";

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding...");

    // Clear old data
    await User.deleteMany({});
    await Financial.deleteMany({});

    // Hash passwords
    const hashedPassword = await bcrypt.hash("123456", 10);

    // Create users
    const users = await User.insertMany([
      {
        name: "Admin User",
        email: "admin@gmail.com",
        password: hashedPassword,
        role: "admin",
        status: "active",
      },
      {
        name: "Analyst User",
        email: "analyst@gmail.com",
        password: hashedPassword,
        role: "analyst",
        status: "active",
      },
      {
        name: "Viewer User",
        email: "viewer@gmail.com",
        password: hashedPassword,
        role: "viewer",
        status: "active",
      },
    ]);

    const adminUser = users[0];
    const analystUser = users[1];
    const viewerUser = users[2];

    // Create sample financial records
    await Financial.insertMany([
      {
        createdBy: adminUser._id,
        amount: 50000,
        type: "income",
        category: "Salary",
        date: new Date("2026-01-05"),
        notes: "January salary",
      },
      {
        createdBy: adminUser._id,
        amount: 1200,
        type: "expense",
        category: "Food",
        date: new Date("2026-01-08"),
        notes: "Groceries and snacks",
      },
      {
        createdBy: adminUser._id,
        amount: 3000,
        type: "expense",
        category: "Rent",
        date: new Date("2026-01-10"),
        notes: "Room rent payment",
      },
      {
        createdBy: adminUser._id,
        amount: 10000,
        type: "income",
        category: "Freelance",
        date: new Date("2026-02-02"),
        notes: "Freelance web project",
      },
      {
        createdBy: adminUser._id,
        amount: 1500,
        type: "expense",
        category: "Transport",
        date: new Date("2026-02-05"),
        notes: "Cab and fuel",
      },
      {
        createdBy: adminUser._id,
        amount: 2000,
        type: "expense",
        category: "Shopping",
        date: new Date("2026-02-09"),
        notes: "Clothes and essentials",
      },
      {
        createdBy: analystUser._id,
        amount: 40000,
        type: "income",
        category: "Salary",
        date: new Date("2026-03-01"),
        notes: "March salary",
      },
      {
        createdBy: analystUser._id,
        amount: 2500,
        type: "expense",
        category: "Food",
        date: new Date("2026-03-03"),
        notes: "Restaurant and groceries",
      },
      {
        createdBy: viewerUser._id,
        amount: 15000,
        type: "income",
        category: "Part-time",
        date: new Date("2026-03-07"),
        notes: "Part-time income",
      },
      {
        createdBy: viewerUser._id,
        amount: 800,
        type: "expense",
        category: "Entertainment",
        date: new Date("2026-03-10"),
        notes: "Movie and snacks",
      },
    ]);

    console.log("Seed data inserted successfully!");
    console.log("=================================");
    console.log("Test Users:");
    console.log("Admin   -> admin@gmail.com / 123456");
    console.log("Analyst -> analyst@gmail.com / 123456");
    console.log("Viewer  -> viewer@gmail.com / 123456");
    console.log("=================================");

    process.exit();
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
};

seedData();