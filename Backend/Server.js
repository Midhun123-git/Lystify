// // import express from "express";
// // import cors from "cors";
// // import mongoose from "mongoose";
// // import "dotenv/config";
// // import passport from "passport";
// // import "./config/passport.js";
// // import authRoutes from "./routes/auth.js";

// // const app = express();

// // app.use(
// //   cors({
// //     origin: [
// //       "http://localhost:5173",
// //       "https://lystify-org.vercel.app",
// //     ],
// //     credentials: true,
// //   })
// // );

// // app.use(express.json());
// // app.use(passport.initialize());

// // app.use("/api/auth", authRoutes);

// // let isConnected = false;

// // const connectDB = async () => {
// //   if (isConnected) return;

// //   await mongoose.connect(process.env.MONGO_URI);
// //   isConnected = true;
// //   console.log("MongoDB Connected");
// // };

// // connectDB();

// // export default app;

// import express from "express";
// import cors from "cors";
// import mongoose from "mongoose";
// import "dotenv/config";
// import passport from "passport";

// import "./config/passport.js";
// import authRoutes from "./routes/auth.js";

// const app = express();

// app.use(
//   cors({
//     origin: [
//       "http://localhost:5173",
//       "https://lystify-org.vercel.app",
//     ],
//     credentials: true,
//   })
// );

// app.use(express.json());
// app.use(passport.initialize());

// // ✅ ROOT ROUTE (fixes Cannot GET /)
// app.get("/", (req, res) => {
//   res.status(200).send("🚀 Lystify Backend is running on Vercel");
// });

// app.use("/api/auth", authRoutes);

// // MongoDB (safe for Vercel)
// let isConnected = false;

// const connectDB = async () => {
//   if (isConnected) return;

//   await mongoose.connect(process.env.MONGO_URI);
//   isConnected = true;
//   console.log("MongoDB Connected");
// };

// connectDB();

// export default app;

// 

import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import "dotenv/config";
import passport from "passport";

import "./config/passport.js";
import authRoutes from "./routes/auth.js";

const app = express();

/* ✅ TRUST PROXY for Vercel cookies (needed if using cookies) */
app.set("trust proxy", 1);

/* ✅ CORS (Allow frontend) */
app.use(
  cors({
    origin: [
      "http://localhost:5173",                 // dev
      "https://lystify-org.vercel.app",       // deployed frontend
    ],
    credentials: false,                        // ❌ set false to fix ERR_NETWORK
  })
);

app.use(express.json());
app.use(passport.initialize());

/* ROOT TEST */
app.get("/", (req, res) => {
  res.status(200).send("🚀 Lystify Backend Running");
});

/* ROUTES */
app.use("/api/auth", authRoutes);

/* MONGODB */
let isConnected = false;
const connectDB = async () => {
  if (isConnected) return;
  try {
    await mongoose.connect(process.env.MONGO_URI);
    isConnected = true;
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
  }
};

connectDB();

export default app;
