
require("dotenv").config();

const mongoose = require("mongoose");
const Match = require("../models/Match");
const Ball = require("../models/Ball");
const Prediction = require("../models/Prediction");

const resetDemoMatch = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        const match = await Match.findOne({ matchKey: "demo" });

        if (!match) {
            console.log("Demo match not found.");
            return;
        }

        // Remove old deliveries and predictions only.
        const deletedBalls = await Ball.deleteMany({
            match: match._id
        });

        const deletedPredictions = await Prediction.deleteMany({
            match: match._id
        });

        // Reset the match to the beginning of the first innings.
        match.status = "live";
        match.currentInnings = 1;
        match.lastBallSeq = 0;

        match.innings = [{
            battingTeam: match.teamA,
            bowlingTeam: match.teamB,
            runs: 0,
            wickets: 0,
            legalBalls: 0,
            target: null,
            completed: false,
            completedAt: null
        }];

        match.startedAt = new Date();

        await match.save();

        console.log("Demo match reset successfully!");
        console.log("Deleted balls:", deletedBalls.deletedCount);
        console.log("Deleted predictions:", deletedPredictions.deletedCount);
        console.log("Score: 0/0");
        console.log("Overs: 0.0");
        console.log("First innings ready.");
    } catch (error) {
        console.error("Reset failed:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

resetDemoMatch();
