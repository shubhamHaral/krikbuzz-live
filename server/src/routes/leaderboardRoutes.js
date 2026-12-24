
const express = require("express");
const router = express.Router();

const {
    getLeaderboard
} = require("../controllers/leaderboardController");

router.get("/:id/leaderboard", getLeaderboard);

module.exports = router;
