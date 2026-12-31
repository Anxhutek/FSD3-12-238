// Experiment 7: create database studentDB with a collection students
import { client, connect } from "./db.js";

const db = await connect();

// MongoDB creates the database when its first collection is created
const found = await db.listCollections({ name: "students" }).toArray();
if (found.length === 0) {
  await db.createCollection("students");
  console.log("Collection students created");
} else {
  console.log("Collection students already exists");
}

const { databases } = await client.db().admin().listDatabases();
console.log("Databases:", databases.map((d) => d.name));

const collections = await db.listCollections().toArray();
console.log("Collections in studentDB:", collections.map((c) => c.name));

await client.close();
