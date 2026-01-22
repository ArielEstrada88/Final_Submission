const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

// ------------------------
// Auth routes
// ------------------------

// Welcome / Home route
router.get("/home", authController.home);

// Registration / Login / Logout
router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/logout", authController.logout);

// Protected example route
router.get("/protected", authController.protected);

module.exports = router;
