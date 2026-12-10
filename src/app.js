
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

// Import routes
const authRoutes = require("./routes/authRoutes");
const customerRoutes = require("./routes/customerRoutes");

const app = express();

// Security middleware
app.use(helmet());

// Cross-origin configuration
app.use(cors());

// Parse incoming JSON requests
app.use(express.json());

// Health check API
app.get("/api/v1/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "LedgerX API is running!"
    });
});

// Authentication routes
app.use("/api/v1/auth", authRoutes);

// Customer routes
app.use("/api/v1/customers", customerRoutes);

module.exports = app;
