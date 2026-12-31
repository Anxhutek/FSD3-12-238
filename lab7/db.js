import { MongoClient } from "mongodb";

// local MongoDB by default, set MONGO_URI to use MongoDB Atlas
const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";

export const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });

export const connect = async () => {
  try {
    await client.connect();
    return client.db("studentDB");
  } catch (e) {
    console.log("MongoDB not connected:", e.message);
    console.log("Is the MongoDB server running?");
    process.exit(1);
  }
};
