import express from "express";

import cors from "cors";

import authRoutes from "./routes/auth.js";
import healthRoutes from "./routes/health.js";
import interviewRoutes from "./routes/interview.js";

const app = express();

// middlewares
app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
  console.log("INCOMING:", req.method, req.url);
  next();
});


// root test
app.get("/", (req, res) => {
  res.send("APP.JS IS RUNNING");
});

// routes
app.use("/health", healthRoutes);
app.use("/auth", authRoutes);
app.use("/interview", interviewRoutes);

export default app;
