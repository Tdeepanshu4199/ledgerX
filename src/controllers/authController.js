
const User = require("../models/User");
const { hashPassword, comparePassword } = require("../utils/password");
const jwt = require("jsonwebtoken");

// REGISTER A NEW USER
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


// LOGIN AN EXISTING USER
const loginUser = async (req, res) => {
    try {
        // 1. Get login credentials
        const { email, password } = req.body;

        // 2. Validate input
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password"
            });
        }

        // 3. Find user by email and retrieve password hash
        const user = await User.findOne({
            email: email.toLowerCase().trim()
        }).select("+password");

        // 4. Check if user exists
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // 5. Compare entered password with stored password hash
        const isPasswordCorrect = await comparePassword(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // 6. Generate JWT token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // 7. Send successful login response
        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

// Get currently authenticated user's profile
const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Get profile error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};



// EXPORT BOTH CONTROLLERS
module.exports = {
    registerUser,
    loginUser,
    getMe
};
