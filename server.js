
const app = require("./src/app");

const PORT = process.env.PORT || 5000;

// Start the server
const server = app.listen(PORT, () => {
    console.log(`LedgerX server running on port ${PORT}`);
});
