import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import studentRoutes from "./routes/studentRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 5000;
const dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json());

// Render calls this route to check that the app is healthy
app.get("/api/health", (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.status(connected ? 200 : 503).json({ database: connected ? "connected" : "disconnected" });
});

app.use("/api/students", studentRoutes);

// In production the same server also sends the React build (client/dist).
// In development Vite serves React on port 5173.
app.use(express.static(path.join(dirname, "../client/dist")));

app.use(notFound);
app.use(errorHandler);

await connectDB();
app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`));
