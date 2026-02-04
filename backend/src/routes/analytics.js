import express from "express";
const router = express.Router();

/* ===== FAILURE-FIRST ANALYTICS ===== */
router.post("/report", (req, res) => {
  const { interviewId, timeTaken, explanationLength, codeChanges } = req.body;

  const analytics = {
    interviewId,

    timeAnalysis: {
      totalTime: timeTaken,
      insight:
        timeTaken > 2400
          ? "You ran out of time. Try locking an approach earlier."
          : "Time usage was under control."
    },

    thinkingPattern: {
      insight:
        explanationLength < 40
          ? "Your explanation was too brief. Interviewers expect clarity."
          : "Explanation depth was good."
    },

    codingBehavior: {
      insight:
        codeChanges > 5
          ? "You changed code too frequently. Indicates uncertainty."
          : "Code changes were stable."
    },

    failureSignals: [
      timeTaken > 2400 && "Panic in last 10 minutes",
      explanationLength < 40 && "Weak communication",
      codeChanges > 5 && "Unclear initial approach"
    ].filter(Boolean),

    finalNote:
      "Focus on clarity first, optimization second. Interviewers value reasoning."
  };

  res.json({
    success: true,
    analytics
  });
});

export default router;
