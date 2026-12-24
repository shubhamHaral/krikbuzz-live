
const Prediction = require("../models/Prediction");
const Match = require("../models/Match");

const getLeaderboard = async (req, res) => {
    try {
        const match = await Match.findOne({
            matchKey: req.params.id
        });

        if (!match) {
            return res.status(404).json({
                message: "Match not found"
            });
        }

        const leaderboard = await Prediction.aggregate([
            {
                $match: {
                    match: match._id,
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

        return res.status(200).json({
            leaderboard
        });

    } catch (error) {
        console.error("Leaderboard error:", error.message);

        return res.status(500).json({
            message: "Failed to fetch leaderboard"
        });
    }
};

module.exports = {
    getLeaderboard
};
