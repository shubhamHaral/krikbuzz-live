const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        match: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Match",
            required: true
        },

        text: {
            type: String,
            required: true,
            trim: true,
            maxlength: 500
        },

        // Reply to another chat message
        replyTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Chat",
            default: null
        },

        moderationStatus: {
            type: String,
            enum: ["approved", "blocked"],
            default: "approved"
        },

        reactions: [
            {
                user: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "User",
                    required: true
                },
                emoji: {
                    type: String,
                    enum: ["❤️", "🔥", "😂", "👏", "😮"],
                    required: true
                }
            }
        ]
    },
    {
        timestamps: true
    }
);

chatSchema.index({ match: 1, createdAt: -1 });

module.exports = mongoose.model("Chat", chatSchema);