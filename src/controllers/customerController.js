
const Customer = require("../models/Customer");

// CREATE A NEW CUSTOMER
const createCustomer = async (req, res) => {
    try {
        const { name, phone, email, notes } = req.body;

        if (!name || !phone) {
            return res.status(400).json({
                success: false,
                message: "Customer name and phone are required"
            });
        }

        const customer = await Customer.create({
            user: req.user.userId,
            name,
            phone,
            email,
            notes
        });

        return res.status(201).json({
            success: true,
            message: "Customer created successfully",
            customer
        });

    } catch (error) {
        console.error("Create customer error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

// GET ALL CUSTOMERS OF LOGGED-IN USER
const getCustomers = async (req, res) => {
    try {
        const customers = await Customer.find({
            user: req.user.userId
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: customers.length,
            customers
        });

    } catch (error) {
        console.error("Get customers error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = {
    createCustomer,
    getCustomers
};
