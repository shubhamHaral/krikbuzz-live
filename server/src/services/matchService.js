
const Match = require("../models/Match");

const createDemoMatch = async () => {
    let match = await Match.findOne({ matchKey: "demo" });

    if (match) {
        console.log("Existing demo match loaded!");

        // Migrate older match records.
        if (!match.currentCycle) {
            match.currentCycle = 1;
        }

        match.innings.forEach(innings => {
            if (!innings.cycle) {
                innings.cycle = match.currentCycle;
            }
        });
        
        // Resume a completed match with a fresh cycle.
        if (match.status === "completed") {
            match.status = "live";
            match.currentCycle = (match.currentCycle || 1) + 1;
            match.currentInnings = 1;

            match.innings = [
                {
                    cycle: match.currentCycle,
                    battingTeam: match.teamA,
                    bowlingTeam: match.teamB,
                    runs: 0,
                    wickets: 0,
                    legalBalls: 0,
                    target: null,
                    completed: false
                }
            ];

            await match.save();

            console.log("New demo match cycle started!");
        }

        return match;
    }

    match = await Match.create({
        matchKey: "demo",
        teamA: "India",
        teamB: "Australia",
        format: "T20",
        status: "live",
        currentCycle: 1,
        currentInnings: 1,
        innings: [
            {
                cycle: 1,
                battingTeam: "India",
                bowlingTeam: "Australia",
                runs: 0,
                wickets: 0,
                legalBalls: 0,
                target: null,
                completed: false
            }
        ],
        lastBallSeq: 0
    });

    console.log("Demo match created!");

    return match;
};

module.exports = { createDemoMatch };
