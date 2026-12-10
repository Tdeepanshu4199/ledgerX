
const express = require("express");

const router = express.Router();

// Import controllers
const {
    registerUser,
    loginUser,
    getMe
} = require("../controllers/authController");

// Import authentication middleware
const authMiddleware = require("../middleware/authMiddleware");

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected route
router.get("/me", authMiddleware, getMe);

module.exports = router;
