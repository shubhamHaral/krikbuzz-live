
require("dotenv").config();

const mongoose = require("mongoose");
const User = require("../models/User");

const resetPassword = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        const user = await User.findOne({
            email: "shubham.test@example.com"
        });

        if (!user) {
            console.log("Test account not found.");
            return;
        }

        user.password = "KrikbuzzTest@2026";
        await user.save();

        console.log("Test account password reset successfully!");
    } catch (error) {
        console.error("Password reset failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

resetPassword();
