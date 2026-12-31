// Adds sample students, only when the register is empty:  npm run seed
import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Student from "./models/Student.js";

const rows = [
  ["S101", "Aarav Sharma", "aarav.sharma@example.com", "CSE", 3],
  ["S102", "Priya Patel", "priya.patel@example.com", "IT", 3],
  ["S103", "Rohan Iyer", "rohan.iyer@example.com", "ECE", 5],
  ["S104", "Ananya Chatterjee", "ananya.chatterjee@example.com", "CSE (AI & ML)", 3],
  ["S105", "Vikram Malhotra", "vikram.malhotra@example.com", "ME", 7],
  ["S106", "Neha Joshi", "neha.joshi@example.com", "CSE", 1],
];

await connectDB();

if ((await Student.countDocuments()) > 0) {
  console.log("Register already has students, nothing added");
} else {
  await Student.create(
    rows.map(([rollNo, name, email, course, semester]) => ({ rollNo, name, email, course, semester }))
  );
  console.log(`Added ${rows.length} sample students`);
}

await mongoose.disconnect();
