
const Match = require("../models/Match");
const Ball = require("../models/Ball");
const { recordBall } = require("../services/scoringEngine");

// Get all matches
exports.getMatches = async (req, res) => {
    try {
        const matches = await Match.find();
        res.status(200).json({ matches });
    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch matches"
        });
    }
};

// Get a match by ID or match key
exports.getMatchById = async (req, res) => {
    try {
        const match = await Match.findOne({
            matchKey: req.params.id
        });

        if (!match) {
            return res.status(404).json({
                message: "Match not found"
            });
        }

        res.json({ match });
    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch match"
        });
    }
};

// Get balls after a sequence number
exports.getBalls = async (req, res) => {
    try {
        const match = await Match.findOne({
            matchKey: req.params.id
        });

        if (!match) {
            return res.status(404).json({
                message: "Match not found"
            });
        }

        const since = Number(req.query.since || 0);

        if (!Number.isSafeInteger(since) || since < 0) {
            return res.status(400).json({
                message: "Invalid sequence number"
            });
        }

        const balls = await Ball.find({
            match: match._id,
            seq: { $gt: since }
        })
            .sort({ seq: 1 });

        res.json({ balls });
    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch balls"
        });
    }
};

// Admin: manually simulate one delivery
exports.simulateBall = async (req, res) => {
    try {
        const match = await Match.findOne({
            matchKey: req.params.id
        });

        if (!match) {
            return res.status(404).json({
                message: "Match not found"
            });
        }

        if (match.status !== "live") {
            return res.status(400).json({
                message: "Match is not live"
            });
        }

        const outcomes = [
            { runs: 0, extras: 0, extraType: "none" },
            { runs: 1, extras: 0, extraType: "none" },
            { runs: 2, extras: 0, extraType: "none" },
            { runs: 3, extras: 0, extraType: "none" },
            { runs: 4, extras: 0, extraType: "none" },
            { runs: 6, extras: 0, extraType: "none" },
            { runs: 0, extras: 1, extraType: "wide" }
        ];

        const outcome =
            outcomes[Math.floor(Math.random() * outcomes.length)];

        const ball = await recordBall(match._id, {
            ...outcome,
            wicket: false,
            batter: "Virat Kohli",
            bowler: "Mitchell Starc"
        });

        res.status(201).json({
            message: "Delivery simulated successfully",
            ball
        });

    } catch (error) {
        console.error("Admin simulation error:", error.message);

        res.status(400).json({
            message: error.message
        });
    }
};
