
const Prediction = require("../models/Prediction");
const Match = require("../models/Match");
const Ball = require("../models/Ball");

const submitPrediction = async (req, res) => {
    try {
        const { innings, over, bucket } = req.body;

        const match = await Match.findOne({
            matchKey: req.params.id
        });

        if (!match) {
            return res.status(404).json({
                message: "Match not found"
            });
        }
        if (req.user.role !== "fan") {
            return res.status(403).json({
                message: "Only fans can submit predictions"
            });
        }

        if (
            !Number.isInteger(innings) ||
            !Number.isInteger(over) ||
            innings < 1 ||
            innings > 2 ||
            over < 1 ||
            over > 20 ||
            !["0-5", "6-10", "11+"].includes(bucket)
        ) {
            return res.status(400).json({
                message: "Invalid prediction details"
            });
        }

        if (match.status !== "live") {
            return res.status(400).json({
                message: "Match is not live"
            });
        }

        if (innings !== match.currentInnings) {
            return res.status(400).json({
                message: "This innings is not currently active"
            });
        }

        const inningsData = match.innings[innings - 1];

        if (!inningsData || inningsData.completed) {
            return res.status(400).json({
                message: "This innings is completed"
            });
        }

        // Calculate the upcoming over.
        let upcomingOver =
            Math.floor(inningsData.legalBalls / 6) + 1;

        console.log("PREDICTION DEBUG:", {
            requestedInnings: innings,
            requestedOver: over,
            currentInnings: match.currentInnings,
            legalBalls: inningsData.legalBalls,
            calculatedOver: upcomingOver
        });

        // Check whether the current over has started.
        const currentOverStarted = await Ball.exists({
            match: match._id,
            cycle: match.currentCycle || 1,
            innings,
            over: upcomingOver
        });

        // If started, predict the next over.
        if (currentOverStarted) {
            upcomingOver += 1;
        }

        if (over !== upcomingOver || upcomingOver > 20) {
            return res.status(400).json({
                message: "Prediction is only allowed for the upcoming over"
            });
        }

        // Save prediction.
        const prediction = await Prediction.create({
            user: req.user._id,
            match: match._id,
            cycle: match.currentCycle || 1,
            innings,
            over,
            bucket,
            status: "pending"
        });

        return res.status(201).json({
            message: "Prediction submitted successfully",
            prediction
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "You already submitted a prediction for this over"
            });
        }

        console.error("Prediction error:", error.message);

        return res.status(500).json({
            message: "Failed to submit prediction"
        });
    }
};

module.exports = {
    submitPrediction
};
