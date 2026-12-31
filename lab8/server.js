import "dotenv/config"; // reads .env file
import express from "express";
import connectDB from "./config/db.js";
import studentRoutes from "./routes/studentRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => res.json({ msg: "Student API is running" }));
app.use("/students", studentRoutes);

// these two must be last
app.use(notFound);
app.use(errorHandler);

await connectDB();
app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`));
