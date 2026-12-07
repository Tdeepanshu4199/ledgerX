
const User = require("../models/User");
const { hashPassword } = require("../utils/password");

// Register a new user
const registerUser = async (req, res) => {
    try {
        // 1. Get user details from request body
        const { fullName, email, password } = req.body;

        // 2. Check whether all fields are provided
        if (!fullName || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide full name, email and password"
            });
        }

        // 3. Check if the email already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "An account with this email already exists"
            });
        }

        // 4. Hash the password
        const hashedPassword = await hashPassword(password);

        // 5. Create the user in MongoDB
        const user = await User.create({
            fullName,
            email,
            password: hashedPassword
        });

        // 6. Send success response
        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Registration error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = { registerUser };
