
const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const {
    submitPrediction
} = require("../controllers/predictionController");

router.post("/:id/predictions", protect, submitPrediction);

module.exports = router;
