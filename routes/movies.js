// routes/movies.js
const express = require("express");
const router = express.Router();
const MoviesController = require("../controllers/moviesController");
const jwt = require("jsonwebtoken");
const SECRET_KEY = process.env.JWT_SECRET || "your_secret_key";

// -------------------
// JWT middleware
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
// Movie routes (all protected)
// -------------------

// GET /movies - list all movies
router.get("/", protectedRoute, MoviesController.getAllMovies);

// GET /movies/:id - get single movie by ID
router.get("/:id", protectedRoute, MoviesController.getMovieById);

// POST /movies - create a new movie
router.post("/", protectedRoute, MoviesController.createMovie);

// PATCH /movies/:id - update a movie
router.patch("/:id", protectedRoute, MoviesController.updateMovie);

// DELETE /movies/:id - delete a movie
router.delete("/:id", protectedRoute, MoviesController.deleteMovie);

module.exports = router;
