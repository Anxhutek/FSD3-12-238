import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    rollNo: {
      type: String,
      required: [true, "rollNo is required"],
      unique: true,
      trim: true,
      uppercase: true,
    },
    name: {
      type: String,
      required: [true, "name is required"],
      trim: true,
    },
    age: {
      type: Number,
      required: [true, "age is required"],
      min: [16, "age must be 16 or more"],
      max: [100, "age must be 100 or less"],
    },
    course: {
      type: String,
      required: [true, "course is required"],
      trim: true,
    },
  },
  { timestamps: true }
);

// model Student -> collection "students"
export default mongoose.model("Student", studentSchema);
