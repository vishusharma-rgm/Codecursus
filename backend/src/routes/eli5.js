import express from "express";
const router = express.Router();

/* ===== ELI5 CHECKER ===== */
router.post("/check", (req, res) => {
  const { explanation } = req.body;

  const wordCount = explanation.trim().split(/\s+/).length;
  const usesSimpleWords =
    !explanation.match(/O\(|complexity|hashmap|recursion|dp/i);

  let clarityScore = 0;
  let feedback = [];

  if (wordCount >= 40) {
    clarityScore += 40;
  } else {
    feedback.push(
      "Your explanation is too short. Interviewers expect structured thinking."
    );
  }

  if (usesSimpleWords) {
    clarityScore += 40;
  } else {
    feedback.push(
      "You used technical jargon. Try explaining it in simpler terms."
    );
  }

  if (explanation.includes("example")) {
    clarityScore += 20;
  } else {
    feedback.push(
      "You did not use an example. Simple examples improve clarity."
    );
  }

  res.json({
    success: true,
    clarityScore,
    verdict:
      clarityScore >= 70
        ? "Interview-ready explanation"
        : "Needs clearer explanation",
    feedback
  });
});

export default router;
