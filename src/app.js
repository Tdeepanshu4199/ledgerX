
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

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

module.exports = app;
