
const jwt = require("jsonwebtoken");

// Middleware to authenticate users
const authMiddleware = (req, res, next) => {
    try {
        // 1. Get the Authorization header
        const authHeader = req.headers.authorization;

        // 2. Check whether token exists
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access denied. No token provided."
            });
        }

        // 3. Extract token from "Bearer <token>"
        const token = authHeader.split(" ")[1];

        // 4. Verify JWT token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 5. Attach user ID to request object
        req.user = {
            userId: decoded.userId
        };

        // 6. Move to the next middleware or controller
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};

module.exports = authMiddleware;
