
const mongoose = require("mongoose");

const inningsSchema = new mongoose.Schema(
    {
        battingTeam: {
            type: String,
            required: true
        },
        bowlingTeam: {
            type: String,
            required: true
        },
        cycle: {
            type: Number,
            required: true,
            default: 1,
            min: 1
        },
        runs: {
            type: Number,
            default: 0
        },
        wickets: {
            type: Number,
            default: 0
        },
        legalBalls: {
            type: Number,
            default: 0
        },
        target: {
            type: Number,
            default: null
        },
        completed: {
            type: Boolean,
            default: false
        },
        completedAt: {
            type: Date,
            default: null
        }
    },
    { _id: false }
);

const matchSchema = new mongoose.Schema(
    {
        matchKey: {
            type: String,
            required: true,
            unique: true,
            default: "demo"
        },
        teamA: {
            type: String,
            required: true
        },
        teamB: {
            type: String,
            required: true
        },
        format: {
            type: String,
            default: "T20"
        },
        status: {
            type: String,
            enum: ["upcoming", "live", "completed"],
            default: "live"
        },
        currentInnings: {
            type: Number,
            default: 1
        },
        currentCycle: {
            type: Number,
            default: 1,
            min: 1
        },
        innings: {
            type: [inningsSchema],
            default: []
        },
        lastBallSeq: {
            type: Number,
            default: 0
        },
        startedAt: {
            type: Date,
            default: Date.now
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Match", matchSchema);
