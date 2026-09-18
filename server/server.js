import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import projectRoutes from "./routes/projects.js";
import contactRoutes from "./routes/contact.js";

dotenv.config();

const app = express();

// ============ CORS ============
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:3000",
  process.env.CLIENT_ORIGIN,
].filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      // Postman / mobile apps / server-to-server (no origin)
      if (!origin) return callback(null, true);

      // Explicit whitelist (localhost + CLIENT_ORIGIN env var)
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      // ✅ Vercel preview + production URLs automatically allow
      if (origin.endsWith(".vercel.app")) {
        return callback(null, true);
      }

      console.warn(`⚠️ CORS blocked: ${origin}`);
      callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use(express.json());

// ============ DB CONNECT MIDDLEWARE ============
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    res.status(500).json({
      error: "Database connection failed",
      details: err.message,
    });
  }
});

// ============ ROUTES ============
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    dbState: mongoose.connection.readyState,
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/projects", projectRoutes);
app.use("/api/contact", contactRoutes);

// ============ 404 ============
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ============ ERROR HANDLER ============
app.use((err, req, res, next) => {
  console.error("Server error:", err.message);
  res.status(500).json({ error: "Internal server error" });
});

// ============ LOCAL DEV ONLY ============
// Vercel pe ye block skip hoga (VERCEL env automatically set hoti hai)
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
}

// ============ VERCEL KE LIYE ============
export default app;