
const mongoose = require("mongoose");

const ballSchema = new mongoose.Schema(
    {
        match: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Match",
            required: true
        },

        seq: {
            type: Number,
            required: true
        },

        innings: {
            type: Number,
            required: true,
            min: 1
        },
        cycle: {
            type: Number,
            required: true,
            default: 1,
            min: 1
        },

        over: {
            type: Number,
            required: true,
            min: 1
        },

        ballInOver: {
            type: Number,
            required: true,
            min: 1,
            max: 6
        },

        batter: {
            type: String,
            default: ""
        },

        bowler: {
            type: String,
            default: ""
        },

        runs: {
            type: Number,
            default: 0
        },

        extras: {
            type: Number,
            default: 0
        },

        extraType: {
            type: String,
            enum: ["none", "wide", "no-ball", "bye", "leg-bye"],
            default: "none"
        },

        totalRuns: {
            type: Number,
            required: true,
            default: 0
        },

        legalBall: {
            type: Boolean,
            default: true
        },

        wicket: {
            type: Boolean,
            default: false
        },

        dismissalType: {
            type: String,
            default: null
        },

        commentary: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

// Unique sequence number within each match.
ballSchema.index({ match: 1, seq: 1 }, { unique: true });

module.exports = mongoose.model("Ball", ballSchema);
