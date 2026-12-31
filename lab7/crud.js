// Experiment 8: insert, find, update and delete on studentDB.students
import { client, connect } from "./db.js";

const db = await connect();
const students = db.collection("students");

const show = async (title) => {
  console.log(`\n${title}`);
  console.table(await students.find({}, { projection: { _id: 0 } }).toArray());
};

const rows = [
  { rollNo: "S101", name: "Aarav Sharma", age: 19, course: "CSE" },
  { rollNo: "S102", name: "Priya Patel", age: 21, course: "IT" },
  { rollNo: "S103", name: "Rohan Iyer", age: 22, course: "ECE" },
  { rollNo: "S104", name: "Ananya Chatterjee", age: 20, course: "CSE" },
  { rollNo: "S105", name: "Vikram Malhotra", age: 23, course: "ME" },
];

// remove only these 5 roll numbers, so the program can run again and again
await students.deleteMany({ rollNo: { $in: rows.map((r) => r.rollNo) } });

// 1. insert 5 student records
const inserted = await students.insertMany(rows);
console.log(`1. Inserted ${inserted.insertedCount} students`);
await show("All students");

// 2. find all students older than 20 ($gt = greater than)
const older = await students
  .find({ age: { $gt: 20 } }, { projection: { _id: 0 } })
  .toArray();
console.log(`\n2. Students older than 20: ${older.length}`);
console.table(older);

// 3. update a student's age using $set (other fields stay the same)
const updated = await students.updateOne(
  { rollNo: "S101" },
  { $set: { age: 20 } }
);
console.log(`\n3. Updated ${updated.modifiedCount} student (S101 age 19 -> 20)`);

// 4. delete one student
const deleted = await students.deleteOne({ rollNo: "S105" });
console.log(`4. Deleted ${deleted.deletedCount} student (S105)`);

await show("Final data");

await client.close();
