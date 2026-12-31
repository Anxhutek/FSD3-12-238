import Student from "../models/Student.js";

// take only the fields we know, so the client can not change _id or send operators
const pickFields = ({ rollNo, name, email, course, semester } = {}) => ({
  rollNo,
  name,
  email,
  course,
  semester,
});

// GET /api/students
export const getStudents = async (req, res) => {
  const students = await Student.find().sort({ rollNo: 1 });
  res.json({ count: students.length, data: students });
};

// GET /api/students/:id
export const getStudentById = async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ msg: "Student not found" });
  res.json({ data: student });
};

// POST /api/students
export const addStudent = async (req, res) => {
  const student = await Student.create(pickFields(req.body));
  res.status(201).json({ msg: "Student added", data: student });
};

// PUT /api/students/:id
export const updateStudent = async (req, res) => {
  const student = await Student.findByIdAndUpdate(
    req.params.id,
    { $set: pickFields(req.body) },
    { returnDocument: "after", runValidators: true }
  );
  if (!student) return res.status(404).json({ msg: "Student not found" });
  res.json({ msg: "Student updated", data: student });
};

// DELETE /api/students/:id
export const deleteStudent = async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ msg: "Student not found" });
  res.json({ msg: "Student deleted", data: student });
};
