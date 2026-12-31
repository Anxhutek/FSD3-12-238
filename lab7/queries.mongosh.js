// Experiment 7 and 8 in the MongoDB shell
// Run the whole file :  mongosh queries.mongosh.js
// or open mongosh and type the commands one by one (write "use studentDB" first)

db = db.getSiblingDB("studentDB"); // same as: use studentDB
db.students.drop(); // start fresh
db.createCollection("students");

print("--- insert 5 students");
printjson(
  db.students.insertMany([
    { rollNo: "S101", name: "Aarav Sharma", age: 19, course: "CSE" },
    { rollNo: "S102", name: "Priya Patel", age: 21, course: "IT" },
    { rollNo: "S103", name: "Rohan Iyer", age: 22, course: "ECE" },
    { rollNo: "S104", name: "Ananya Chatterjee", age: 20, course: "CSE" },
    { rollNo: "S105", name: "Vikram Malhotra", age: 23, course: "ME" },
  ])
);

print("--- students older than 20");
printjson(db.students.find({ age: { $gt: 20 } }, { _id: 0 }).toArray());

print("--- update age using $set");
printjson(db.students.updateOne({ rollNo: "S101" }, { $set: { age: 20 } }));

print("--- delete one student");
printjson(db.students.deleteOne({ rollNo: "S105" }));

print("--- final data");
printjson(db.students.find({}, { _id: 0 }).toArray());
