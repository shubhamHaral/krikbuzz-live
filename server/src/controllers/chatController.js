
const { moderateMessage } = require("../services/moderationService");
const Chat = require("../models/Chat");
const Match = require("../models/Match");
const {
    broadcastChat,
    broadcastTyping
} = require("../websocket/liveHub");
const { rateLimit } = require("express-rate-limit");

const sendMessage = async (req, res) => {
    try {
        const { text } = req.body;

        if (!text || typeof text !== "string" || !text.trim()) {
            return res.status(400).json({
                message: "Message cannot be empty"
            });
        }

        if (text.trim().length > 500) {
            return res.status(400).json({
                message: "Message cannot exceed 500 characters"
            });
        }

        const match = await Match.findOne({
            matchKey: req.params.id
        });

        if (!match) {
            return res.status(404).json({
                message: "Match not found"
            });
        }

        const isAllowed = await moderateMessage(text.trim());

        if (!isAllowed) {
            return res.status(422).json({
                message: "Your message was blocked by AI moderation."
            });
        }

        const message = await Chat.create({
            user: req.user._id,
            match: match._id,
            text: text.trim(),
            moderationStatus: "approved"
        });

        const populatedMessage = await Chat.findById(message._id)
            .populate("user", "name");

        // Broadcast approved message to connected fans.
        broadcastChat(populatedMessage);

        return res.status(201).json({
            message: "Chat message sent successfully",
            chat: populatedMessage
        });

    } catch (error) {
        console.error("Chat error:", error.message);

        return res.status(500).json({
            message: "Failed to send chat message"
        });
    }
};

const getMessages = async (req, res) => {
    try {
        const match = await Match.findOne({
            matchKey: req.params.id
        });

        if (!match) {
            return res.status(404).json({
                message: "Match not found"
            });
        }

        const messages = await Chat.find({
            match: match._id,
            moderationStatus: "approved"
        })
            .populate("user", "name")
            .sort({ createdAt: -1 })
            .limit(50);

        return res.status(200).json({
            messages: messages.reverse()
        });

    } catch (error) {
        console.error("Get chat error:", error.message);

        return res.status(500).json({
            message: "Failed to fetch chat messages"
        });
    }
};


const toggleReaction = async (req, res) => {
    try {
        const { emoji } = req.body;
        const allowedEmojis = ["❤️", "🔥", "😂", "👏", "😮"];

        if (!allowedEmojis.includes(emoji)) {
            return res.status(400).json({
                message: "Invalid reaction emoji"
            });
        }

        const match = await Match.findOne({
            matchKey: req.params.id
        });

        if (!match) {
            return res.status(404).json({
                message: "Match not found"
            });
        }

        const chat = await Chat.findOne({
            _id: req.params.chatId,
            match: match._id,
            moderationStatus: "approved"
        });

        if (!chat) {
            return res.status(404).json({
                message: "Chat message not found"
            });
        }

        const existingReaction = chat.reactions.find(
            (reaction) =>
                reaction.user.toString() === req.user._id.toString()
        );

        if (existingReaction) {
            if (existingReaction.emoji === emoji) {
                chat.reactions = chat.reactions.filter(
                    (reaction) =>
                        reaction.user.toString() !== req.user._id.toString()
                );
            } else {
                existingReaction.emoji = emoji;
            }
        } else {
            chat.reactions.push({
                user: req.user._id,
                emoji
            });
        }

        await chat.save();

        const updatedChat = await Chat.findById(chat._id)
            .populate("user", "name role")
            .populate("reactions.user", "name");

        broadcastChat(updatedChat);

        return res.status(200).json({
            message: "Reaction updated successfully",
            chat: updatedChat
        });

    } catch (error) {
        console.error("Reaction error:", error.message);

        return res.status(500).json({
            message: "Failed to update reaction"
        });
    }
};


const sendTyping = async (req, res) => {
    try {
        const match = await Match.findOne({
            matchKey: req.params.id
        });

        if (!match) {
            return res.status(404).json({
                message: "Match not found"
            });
        }

        broadcastTyping(match._id.toString(), {
            id: req.user._id.toString(),
            name: req.user.name
        });

        return res.status(200).json({
            message: "Typing status sent"
        });

    } catch (error) {
        console.error("Typing error:", error.message);

        return res.status(500).json({
            message: "Failed to send typing status"
        });
    }
};

const userChatLimiter = rateLimit({
    windowMs: 10 * 1000,
    limit: 5,

    keyGenerator: (req) => {
        console.log("CHAT LIMIT USER:", req.user._id.toString());
        return req.user._id.toString();
    },

    handler: (req, res) => {
        console.log("CHAT RATE LIMIT REACHED");

        res.status(429).json({
            message: "Too many messages. Please wait 10 seconds."
        });
    },

    standardHeaders: true,
    legacyHeaders: false,
    validate: {
        keyGeneratorIpFallback: false
    }
});
module.exports = {
    sendMessage,
    getMessages,
    sendTyping,
    toggleReaction,
    userChatLimiter
};
