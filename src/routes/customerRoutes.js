
const express = require("express");

const router = express.Router();

const {
    createCustomer,
    getCustomers
} = require("../controllers/customerController");

const authMiddleware = require("../middleware/authMiddleware");

// Create a customer
router.post("/", authMiddleware, createCustomer);

// Get all customers of logged-in user
router.get("/", authMiddleware, getCustomers);

module.exports = router;
