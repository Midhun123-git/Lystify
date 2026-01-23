import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import "dotenv/config";
import passport from "passport";              // ✅ ADD
import "./config/passport.js";                // ✅ ADD
import authRoutes from "./routes/auth.js";

const app = express();

// Middleware
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://YOUR-VERCEL-APP.vercel.app"
  ],
  credentials: true
}));

app.use(express.json());
app.use(passport.initialize());               // ✅ ADD

// Routes
app.use("/api/auth", authRoutes);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
