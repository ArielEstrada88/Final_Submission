const express = require("express");
const router = express.Router();
const usersController = require("../controllers/usersController"); // new controller
const jwt = require("jsonwebtoken");
const SECRET_KEY = process.env.JWT_SECRET || "your_secret_key";

// -------------------
// Optional: JWT middleware
// -------------------
const protectedRoute = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded;
    next();
  } catch (err) {
    console.error("Error verifying token:", err);
    res.status(401).json({ message: "Invalid token" });
  }
};

// -------------------
// User routes
// -------------------

// GET /users - list all users (protected)
router.get("/", protectedRoute, usersController.getAllUsers);

// GET /users/:id - get user by ID (protected)
router.get("/:id", protectedRoute, usersController.getUserById);

// POST /users - create new user (usually registration is done via /auth/register)
router.post("/", usersController.createUser);

// PATCH /users/:id - update user (protected)
router.patch("/:id", protectedRoute, usersController.updateUser);

// DELETE /users/:id - delete user (protected, maybe admin only)
router.delete("/:id", protectedRoute, usersController.deleteUser);

module.exports = router;
