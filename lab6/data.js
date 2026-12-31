// we use in memory database, data resets when the server restarts
let students = [
  { id: 1, name: "Aarav Sharma", age: 19, course: "CSE" },
  { id: 2, name: "Priya Patel", age: 21, course: "IT" },
  { id: 3, name: "Rohan Iyer", age: 22, course: "ECE" },
];

let nextId = 4;

export const getStudents = (course) =>
  course ? students.filter((s) => s.course === course) : students;

export const getStudentById = (id) => students.find((s) => s.id === id);

export const addStudent = (student) => {
  const newStudent = { id: nextId++, ...student };
  students.push(newStudent);
  return newStudent;
};

export const updateStudent = (id, changes) => {
  const student = getStudentById(id);
  if (!student) return null;
  return Object.assign(student, changes);
};

export const deleteStudent = (id) => {
  const count = students.length;
  students = students.filter((s) => s.id !== id);
  return students.length < count;
};
