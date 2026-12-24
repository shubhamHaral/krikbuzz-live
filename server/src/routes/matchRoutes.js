
const express = require("express");
const router = express.Router();

const {
    getMatches,
    getMatchById,
    getBalls,
    simulateBall
} = require("../controllers/matchController");

const { askMatch } = require("../controllers/askController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

router.get("/", getMatches);

router.get("/:id/balls", getBalls);

// Ask the Match
router.post("/:id/ask", askMatch);

// Admin-only manual simulation
router.post("/:id/simulate", protect, adminOnly, simulateBall);

router.get("/:id", getMatchById);

module.exports = router;
