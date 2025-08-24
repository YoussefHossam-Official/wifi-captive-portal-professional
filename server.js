import express from "express";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import dotenv from "dotenv";
import morgan from "morgan";
import connectDB from "./config/db.js";
dotenv.config();
const app = express();
app.use(express.json());
app.use(morgan("dev"));

// Connect MongoDB
connectDB();

// Routes
app.use("/api", authRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));