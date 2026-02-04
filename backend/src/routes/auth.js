import express from "express";
const router = express.Router();

/* ===== FAKE USER ===== */
const fakeUser = {
  id: "user_123",
  name: "Test User",
  email: "test@codecource.dev"
};

/* ===== LOGIN ===== */
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  // no validation, no auth
  res.json({
    success: true,
    message: "Login successful",
    user: fakeUser,
    token: "fake-jwt-token"
  });
});

/* ===== SIGNUP ===== */
router.post("/signup", (req, res) => {
  const { name, email, password } = req.body;

  res.json({
    success: true,
    message: "Signup successful",
    user: {
      id: "user_456",
      name,
      email
    },
    token: "fake-jwt-token"
  });
});

export default router;
