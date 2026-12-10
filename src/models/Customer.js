
const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
    {
        // User who owns this customer
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        // Customer's full name
        name: {
            type: String,
            required: [true, "Customer name is required"],
            trim: true
        },

        // Customer's phone number
        phone: {
            type: String,
            required: [true, "Phone number is required"],
            trim: true
        },

        // Customer's email
        email: {
            type: String,
            lowercase: true,
            trim: true
        },

        // Additional information
        notes: {
            type: String,
            trim: true
        }
    },
    {
        timestamps: true
    }
);

const Customer = mongoose.model("Customer", customerSchema);

module.exports = Customer;
