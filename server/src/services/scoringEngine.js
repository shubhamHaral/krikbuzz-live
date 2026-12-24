
const { generateCommentary } = require("./commentaryService");
const { scoreCompletedOver } = require("./predictionService");

const {
    broadcastBall,
    broadcastCommentary,
    broadcastMatchUpdate
} = require("../websocket/liveHub");

const Match = require("../models/Match");
const Ball = require("../models/Ball");
const Prediction = require("../models/Prediction");

const MAX_OVERS = 20;
const MAX_WICKETS = 10;

const recordBall = async (matchId, delivery) => {
    const match = await Match.findById(matchId);

    if (!match || match.status !== "live") {
        throw new Error("Live match not found");
    }

    const cycle = match.currentCycle || 1;
    const completedInningsNumber = match.currentInnings;
    const inningsData = match.innings[completedInningsNumber - 1];

    if (
        !inningsData ||
        inningsData.completed
    ) {
        throw new Error("Current innings is completed");
    }

    if (
        inningsData.legalBalls >= MAX_OVERS * 6 ||
        inningsData.wickets >= MAX_WICKETS
    ) {
        throw new Error("Innings limit reached");
    }

    const extraType = delivery.extraType || "none";

    if (typeof delivery.wicket !== "boolean") {
        throw new Error("Invalid wicket value");
    }

    if (
        delivery.wicket &&
        ["wide", "no-ball"].includes(extraType)
    ) {
        throw new Error("Invalid wicket for this delivery type");
    }

    const allowedExtras = [
        "none",
        "wide",
        "no-ball",
        "bye",
        "leg-bye"
    ];

    if (!allowedExtras.includes(extraType)) {
        throw new Error("Invalid extra type");
    }

    const legalBall = !["wide", "no-ball"].includes(extraType);

    const runs = Number(delivery.runs || 0);
    const extras = Number(delivery.extras || 0);
    const wicket = delivery.wicket;

    if (
        !Number.isInteger(runs) || runs < 0 ||
        !Number.isInteger(extras) || extras < 0
    ) {
        throw new Error("Invalid delivery runs");
    }

    const totalRuns = runs + extras;
    // Recover the sequence counter from the latest saved ball.
    const latestBall = await Ball.findOne({
        match: match._id,
    })
        .sort({ seq: -1 })
        .select("seq")
        .lean();

    const highestSavedSeq = Number(latestBall?.seq || 0);

    const nextSeq =
        Math.max(Number(match.lastBallSeq || 0), highestSavedSeq) + 1;
    const previousLegalBalls = inningsData.legalBalls;
    const over = Math.floor(previousLegalBalls / 6) + 1;

    const ball = await Ball.create({
        match: match._id,
        cycle,
        seq: nextSeq,
        innings: completedInningsNumber,
        over,
        ballInOver: (previousLegalBalls % 6) + 1,
        batter: delivery.batter || "Batter",
        bowler: delivery.bowler || "Bowler",
        runs,
        extras,
        extraType,
        totalRuns,
        legalBall,
        wicket,
        dismissalType: delivery.dismissalType || null
    });

    // Lock predictions for this cycle and over.
    await Prediction.updateMany(
        {
            match: match._id,
            cycle,
            innings: completedInningsNumber,
            over,
            status: "pending"
        },
        {
            $set: { status: "locked" }
        }
    );

    inningsData.runs += totalRuns;

    if (legalBall) {
        inningsData.legalBalls += 1;
    }

    if (wicket) {
        inningsData.wickets += 1;
    }

    match.lastBallSeq = nextSeq;

    const inningsFinished =
        inningsData.legalBalls >= MAX_OVERS * 6 ||
        inningsData.wickets >= MAX_WICKETS;

    const targetReached =
        completedInningsNumber === 2 &&
        inningsData.target !== null &&
        inningsData.runs >= inningsData.target;

    if (inningsFinished || targetReached) {
        inningsData.completed = true;
        inningsData.completedAt = new Date();
    }

    if (targetReached) {
        match.status = "completed";
    }

    await match.save();

    // Broadcast the delivery immediately.
    broadcastBall(ball);

    // Generate commentary without blocking the next delivery.
    generateCommentary(ball)
        .then(async (commentary) => {
            const updatedBall = await Ball.findByIdAndUpdate(
                ball._id,
                { commentary },
                { returnDocument: "after" }
            );

            if (updatedBall) {
                broadcastCommentary(updatedBall);
            }
        })
        .catch(error => {
            console.error("Commentary error:", error.message);
        });

    // Score completed or partially completed overs.
    if (
        (legalBall && inningsData.legalBalls % 6 === 0) ||
        inningsFinished ||
        targetReached
    ) {
        try {
            await scoreCompletedOver(
                match._id,
                cycle,
                completedInningsNumber,
                over
            );
        } catch (error) {
            console.error("Prediction scoring error:", error.message);
        }
    }

    // Start second innings after the first innings finishes.
    if (
        inningsFinished &&
        completedInningsNumber === 1
    ) {
        const firstRuns = inningsData.runs;

        match.innings.push({
            cycle,
            battingTeam: inningsData.bowlingTeam,
            bowlingTeam: inningsData.battingTeam,
            runs: 0,
            wickets: 0,
            legalBalls: 0,
            target: firstRuns + 1,
            completed: false
        });

        match.currentInnings = 2;

        await match.save();

        broadcastMatchUpdate(match);

        console.log(
            `Second innings started. Target: ${firstRuns + 1}`
        );
    }

    // Start a fresh cycle after the second innings finishes.
    if (
        completedInningsNumber === 2 &&
        (inningsFinished || targetReached)
    ) {
        const nextCycle = cycle + 1;

        match.currentCycle = nextCycle;
        match.currentInnings = 1;
        match.status = "live";

        // Preserve the old deliveries in MongoDB.
        // Do not reset lastBallSeq.
        match.innings = [
            {
                cycle: nextCycle,
                battingTeam: match.teamA,
                bowlingTeam: match.teamB,
                runs: 0,
                wickets: 0,
                legalBalls: 0,
                target: null,
                completed: false
            }
        ];

        match.startedAt = new Date();

        await match.save();

        broadcastMatchUpdate(match);

        console.log(`New match cycle started: ${nextCycle}`);
    }

    console.log(`Ball #${nextSeq}: ${totalRuns} runs`);

    return ball;
};

module.exports = { recordBall };
