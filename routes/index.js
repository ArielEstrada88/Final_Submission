// routes/index.js
const express = require("express");
const routes = express.Router();

// Home routes
const authController = require("../controllers/authController");
routes.get("/", authController.home);

// Auth routes
routes.use("/auth", require("./auth"));

// User routes
routes.use("/users", require("./users"));

// Movie routes (if you have them)
routes.use("/movies", require("./movies"));

// Optional: catch-all 404 for unmatched routes
routes.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

module.exports = routes;
