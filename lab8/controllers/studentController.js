import Student from "../models/Student.js";

// Express 5 sends errors of async functions to the error handler in server.js,
// so try/catch is not needed in every function

// take only the fields we know, so the client can not change _id or send operators
const pickFields = ({ rollNo, name, age, course } = {}) => ({
  rollNo,
  name,
  age,
  course,
});

// POST /students
export const addStudent = async (req, res) => {
  const student = await Student.create(pickFields(req.body));
  res.status(201).json({ msg: "Student added", data: student });
};

// GET /students
export const getStudents = async (req, res) => {
  const students = await Student.find().sort({ rollNo: 1 });
  res.status(200).json({ count: students.length, data: students });
};

// PUT /students/:id
export const updateStudent = async (req, res) => {
  const student = await Student.findByIdAndUpdate(
    req.params.id,
    { $set: pickFields(req.body) }, // fields not sent by the client stay the same
    {
      returnDocument: "after", // return the updated student, not the old one
      runValidators: true, // check the schema rules on update also
    }
  );
  if (!student) {
    return res.status(404).json({ msg: "Student not found" });
  }
  res.status(200).json({ msg: "Student updated", data: student });
};

// DELETE /students/:id
export const deleteStudent = async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) {
    return res.status(404).json({ msg: "Student not found" });
  }
  res.status(200).json({ msg: "Student deleted", data: student });
};
