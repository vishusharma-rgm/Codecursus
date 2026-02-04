import express from "express";
const router = express.Router();

/* ===== DEBUG-FIRST PROBLEM (STATIC FOR NOW) ===== */
router.get("/debug", (req, res) => {
  res.json({
    id: "dbg_001",
    title: "Fix the TLE bug",
    difficulty: "medium",
    thinkingMode: [
      "What is the time complexity?",
      "Which loop is unnecessary?",
      "Can this be optimized without changing algorithm?"
    ],
    description:
      "The following code works for small inputs but gives TLE for large inputs. Fix it without changing the algorithm.",
    buggyCode: `
function twoSum(nums, target) {
  let result = [];
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        result.push([i, j]);
      }
    }
  }
  return result;
}
`,
    expectedBehavior:
      "Return all index pairs whose values sum to target, but optimized for large input size.",
    constraints: "1 ≤ nums.length ≤ 10^5",
    followUps: [
      "What if only one pair exists?",
      "What if input is streamed?"
    ]
  });
});

export default router;
