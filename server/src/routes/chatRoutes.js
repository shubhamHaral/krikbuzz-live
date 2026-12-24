const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
    sendMessage,
    getMessages,
    sendTyping,
    toggleReaction,
    userChatLimiter
} = require("../controllers/chatController");

router.post(
    "/:id/chat",
    protect,
    userChatLimiter,
    sendMessage
);

// Fan typing indicator
router.post(
    "/:id/chat/typing",
    protect,
    sendTyping
);

// Fan message reactions
router.post(
    "/:id/chat/:chatId/reactions",
    protect,
    toggleReaction
);

router.get("/:id/chat", getMessages);

module.exports = router;