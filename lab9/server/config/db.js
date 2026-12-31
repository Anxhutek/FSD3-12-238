import mongoose from "mongoose";

const connectDB = async () => {
  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";

  try {
    // dbName is given here, so the same Atlas cluster can hold other projects also
    const conn = await mongoose.connect(uri, {
      dbName: "smsDB",
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`MongoDB connected: ${conn.connection.name}`);
  } catch (e) {
    console.log("MongoDB not connected:", e.message);
    process.exit(1);
  }
};

export default connectDB;
