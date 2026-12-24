
const { broadcastLeaderboard } = require("../websocket/liveHub");
const Ball = require("../models/Ball");
const Prediction = require("../models/Prediction");
const User = require("../models/User");

const getBucket = (runs) => {
    if (runs <= 5) return "0-5";
    if (runs <= 10) return "6-10";
    return "11+";
};


const updateLiveLeaderboard = async (matchId) => {
    const leaderboard = await Prediction.aggregate([
        {
            $match: {
                match: matchId,
                status: "scored"
            }
        },
        {
            $group: {
                _id: "$user",
                points: { $sum: "$points" },
                predictions: { $sum: 1 }
            }
        },
        {
            $sort: {
                points: -1,
                predictions: -1
            }
        },
        {
            $lookup: {
                from: "users",
                localField: "_id",
                foreignField: "_id",
                as: "user"
            }
        },
        {
            $unwind: "$user"
        },
        {
            $project: {
                _id: 0,
                userId: "$user._id",
                name: "$user.name",
                points: 1,
                predictions: 1
            }
        }
    ]);

    broadcastLeaderboard(matchId.toString(), leaderboard);

    return leaderboard;
};


const scoreCompletedOver = async (matchId, cycle, innings, over) => {
    try {
        const result = await Ball.aggregate([
            {
                $match: {
                    match: matchId,
                    cycle,
                    innings,
                    over
                }
            },
            {
                $group: {
                    _id: null,
                    totalRuns: { $sum: "$totalRuns" }
                }
            }
        ]);

        const actualRuns = result[0]?.totalRuns || 0;
        const actualBucket = getBucket(actualRuns);

        const bucketOrder = ["0-5", "6-10", "11+"];

        const predictions = await Prediction.find({
            match: matchId,
            cycle,
            innings,
            over,
            status: { $in: ["pending", "locked"] }
        });

        for (const prediction of predictions) {
            const predictedIndex = bucketOrder.indexOf(
                prediction.bucket
            );

            const actualIndex = bucketOrder.indexOf(actualBucket);

            const difference = Math.abs(
                predictedIndex - actualIndex
            );

            let points = 0;

            if (difference === 0) {
                points = 10;
            } else if (difference === 1) {
                points = 3;
            }

            // Atomically claim this prediction for scoring.
            const updatedPrediction =
                await Prediction.findOneAndUpdate(
                    {
                        _id: prediction._id,
                        status: { $in: ["pending", "locked"] }
                    },
                    {
                        $set: {
                            points,
                            actualRuns,
                            status: "scored"
                        }
                    },
                    { new: true }
                );

            // Already scored by another request.
            if (!updatedPrediction) continue;

            await User.findByIdAndUpdate(
                prediction.user,
                {
                    $inc: { points }
                }
            );
        }

        console.log(
            `Over ${over} scored: ${actualRuns} runs, bucket ${actualBucket}`
        );
        const leaderboard = await updateLiveLeaderboard(matchId);
        console.log("LIVE LEADERBOARD:", leaderboard);
        return {
            actualRuns,
            actualBucket,
            leaderboard
        };

    } catch (error) {
        console.error(
            "Prediction scoring failed:",
            error.message
        );

        throw error;
    }
};

module.exports = { scoreCompletedOver };
