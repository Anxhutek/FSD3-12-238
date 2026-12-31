import mongoose from "mongoose";

// same list is in client/src/courses.js
export const COURSES = ["CSE", "CSE (AI & ML)", "IT", "ECE", "EE", "ME", "CE"];

const studentSchema = new mongoose.Schema(
  {
    rollNo: {
      type: String,
      required: [true, "Enter the roll number"],
      unique: true,
      trim: true,
      uppercase: true,
      match: [/^[A-Z0-9/-]{1,20}$/i, "Use only letters, digits, - and /, up to 20"],
    },
    name: {
      type: String,
      required: [true, "Enter the student's name"],
      trim: true,
      maxlength: [80, "Name can have up to 80 letters"],
    },
    email: {
      type: String,
      required: [true, "Enter an email address"],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter an email like name@example.com"],
    },
    course: {
      type: String,
      required: [true, "Choose a course"],
      enum: { values: COURSES, message: "Choose a course from the list" },
    },
    semester: {
      type: Number,
      required: [true, "Choose a semester"],
      min: [1, "Semester is 1 to 8"],
      max: [8, "Semester is 1 to 8"],
    },
  },
  { timestamps: true }
);

export default mongoose.model("Student", studentSchema);
