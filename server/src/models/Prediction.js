
const mongoose = require("mongoose");

const predictionSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        match: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Match",
            required: true
        },
        cycle: {
            type: Number,
            required: true,
            default: 1,
            min: 1
        },

        innings: {
            type: Number,
            required: true,
            min: 1
        },

        over: {
            type: Number,
            required: true,
            min: 1
        },

        bucket: {
            type: String,
            enum: ["0-5", "6-10", "11+"],
            required: true
        },

        points: {
            type: Number,
            default: 0,
            min: 0
        },

        actualRuns: {
            type: Number,
            default: null
        },

        status: {
            type: String,
            enum: ["pending", "locked", "scored"],
            default: "pending"
        },

        submittedAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

// One prediction per fan, match, innings and over.
predictionSchema.index(
    { user: 1, match: 1, cycle: 1, innings: 1, over: 1 },
    { unique: true }
);

module.exports = mongoose.model("Prediction", predictionSchema);
