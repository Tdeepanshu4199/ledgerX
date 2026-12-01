
const express = require("express");

const app = express();

const PORT = 5000;

// Middleware to parse incoming JSON data
app.use(express.json());

// First API endpoint
app.get("/api/v1/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "LedgerX API is running!"
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`LedgerX server running on port ${PORT}`);
});
