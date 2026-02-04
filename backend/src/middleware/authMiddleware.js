// src/middleware/authMiddleware.js

export const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Expecting: "Bearer token123"
  if (!authHeader) {
    return res.status(401).json({
      success: false,
      message: "Please login to access this resource",
    });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Invalid session. Login again.",
    });
  }

  // Abhi token verify nahi kar rahe
  // Sirf presence check

  next(); // ✅ request ko aage jaane do
};
