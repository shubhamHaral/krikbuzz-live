
const { recordBall } = require("./scoringEngine");
const Match = require("../models/Match");

const outcomes = [
    { runs: 0, extras: 0, extraType: "none" },
    { runs: 1, extras: 0, extraType: "none" },
    { runs: 2, extras: 0, extraType: "none" },
    { runs: 3, extras: 0, extraType: "none" },
    { runs: 4, extras: 0, extraType: "none" },
    { runs: 6, extras: 0, extraType: "none" },
    { runs: 0, extras: 1, extraType: "wide" },
    { runs: 0, extras: 1, extraType: "no-ball" }
];

let simulatorTimer = null;
let isProcessing = false;

const startSimulator = (matchId) => {
    if (simulatorTimer) return;

    console.log("Live cricket simulator started!");

    simulatorTimer = setInterval(async () => {
        if (isProcessing) return;

        isProcessing = true;

        try {
            const match = await Match.findById(matchId);

            if (!match) {
                console.error("Simulator stopped: Match not found. ID:", matchId);
                stopSimulator();
                return;
            }

            if (match.status !== "live") {
                console.log("Simulator waiting for live match...");
                return;
            }

            const inningsData = match.innings[match.currentInnings - 1];

            if (!inningsData) {
                console.log("Simulator waiting for innings data...");
                return;
            }

            if (inningsData.completed) {
                console.log("Current innings completed. Waiting for next innings...");
                return;
            }

            const outcome =
                outcomes[Math.floor(Math.random() * outcomes.length)];

            const wicket =
                outcome.extraType === "none" &&
                outcome.runs === 0 &&
                Math.random() < 0.12;

            await recordBall(matchId, {
                ...outcome,
                wicket,
                dismissalType: wicket ? "bowled" : null,
                batter: inningsData.battingTeam === "India"
                    ? "Virat Kohli"
                    : "Steve Smith",

                bowler: inningsData.bowlingTeam === "India"
                    ? "Jasprit Bumrah"
                    : "Mitchell Starc"
            });

        } catch (error) {
            console.error("Simulator error:", error.message);
        } finally {
            isProcessing = false;
        }

    }, 3000);
};

const stopSimulator = () => {
    if (simulatorTimer) {
        clearInterval(simulatorTimer);
        simulatorTimer = null;
        console.log("Simulator stopped.");
    }
};

module.exports = {
    startSimulator,
    stopSimulator
};
