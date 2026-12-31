# MongoDB (Experiment 7 and 8)

MongoDB is a NoSQL database. It stores **documents** (like JSON objects) inside **collections**.

| SQL | MongoDB |
|---|---|
| database | database |
| table | collection |
| row | document |
| column | field |

## Start MongoDB (choose one)

1. **Local install:** install MongoDB Community Server and mongosh from https://www.mongodb.com/try/download/community
2. **Docker:** `docker run -d --name mongo -p 27017:27017 mongo:8`
3. **MongoDB Atlas (cloud):** create a free cluster, copy the connection string and set it before running

   ```bash
   # Windows PowerShell
   $env:MONGO_URI="mongodb+srv://<user>:<password>@<cluster>/"
   # Mac / Linux
   export MONGO_URI="mongodb+srv://<user>:<password>@<cluster>/"
   ```

## Run with Node.js

```bash
npm install
npm run setup   # Experiment 7: creates studentDB and students
npm run crud    # Experiment 8: insert, find, update, delete
```

## Run in the MongoDB shell

```bash
mongosh queries.mongosh.js
```

This file **drops** the `students` collection first, so do not run it on data you need.

## Commands used

| Work | Command |
|---|---|
| create or switch database | `use studentDB` |
| create collection | `db.createCollection("students")` |
| insert many | `db.students.insertMany([...])` |
| age more than 20 | `db.students.find({ age: { $gt: 20 } })` |
| change one field | `db.students.updateOne({ rollNo: "S101" }, { $set: { age: 20 } })` |
| delete one | `db.students.deleteOne({ rollNo: "S105" })` |

Without `$set`, `updateOne` gives an error. `replaceOne` is the one that replaces the whole document.
