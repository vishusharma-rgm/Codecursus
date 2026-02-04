import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

/* ===== START INTERVIEW ===== */
router.post("/start", authMiddleware, (req, res) => {
  const { problemId } = req.body;

  if (!problemId) {
    return res.status(400).json({
      success: false,
      message: "problemId is required",
    });
  }

  res.json({
    success: true,
    interviewId: "int_001",
    problemId,
    startedAt: Date.now(),
    duration: 45 * 60, // seconds
    rules: {
      hints: false,
      autoComplete: false,
      google: false,
    },
  });
});

/* ===== SUBMIT INTERVIEW ===== */
router.post("/submit", authMiddleware, (req, res) => {
  const { interviewId, code, explanation, timeTaken } = req.body;

  if (!interviewId || !code || !explanation) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields",
    });
  }

  res.json({
    success: true,
    interviewId,
    report: {
      result: "passed",
      timeTaken,
      panicMoments: ["last 10 minutes"],
      weakAreas: ["time complexity analysis"],
      feedback:
        "Good logic, but you spent too long optimizing early. Explain trade-offs clearly.",
    },
  });
});

export default router;
