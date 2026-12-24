
import { MessageCircle } from "lucide-react";

function FanCommunity({
    connection,
    chatMessages,
    chatHistoryLoading,
    onlineFans,
    typingUser,
    chatEndRef,
    activeReactionPicker,
    setActiveReactionPicker,
    handleReaction,
    chatError,
    handleSendChat,
    chatText,
    setChatText,
    handleTyping,
    chatLoading,
    messageStatus
}) {
    return (
        <section className="mx-auto w-full max-w-375 p-4 sm:p-5 md:p-8">
            <div className="mb-6">
                <h2 className="text-2xl font-bold">Fan Community</h2>
                <p className="mt-2 text-sm text-slate-400">
                    Connect with cricket fans and discuss the live match.
                </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111725]">

                {/* Chat Header */}
                <div className="flex items-center justify-between border-b border-white/10 p-5">
                    <div>
                        <h3 className="font-bold">Live Match Chat</h3>
                        <p className="mt-1 text-xs text-slate-400">
                            Join the conversation with cricket fans
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                            {chatMessages.length} messages in this conversation
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <span
                            className={`h-2.5 w-2.5 rounded-full ${connection === "connected"
                                ? "bg-emerald-400"
                                : connection === "connecting"
                                    ? "bg-yellow-400"
                                    : "bg-red-400"
                                }`}
                        />

                        <span className="text-xs text-slate-400">
                            {connection === "connected"
                                ? "Connected"
                                : connection === "connecting"
                                    ? "Connecting..."
                                    : "Reconnecting..."}
                        </span>

                        <span className="text-xs font-medium text-emerald-400">
                            <span className="relative mr-1 inline-flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                            </span>
                            {onlineFans} fans online
                        </span>

                        <MessageCircle className="text-blue-400" size={22} />
                    </div>
                </div>

                {/* Chat Messages */}
                <div className="min-h-87.5 max-h-125 space-y-4 overflow-y-auto p-5">

                    {chatHistoryLoading ? (
                        <div className="flex flex-col items-center justify-center py-16">
                            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500/20 border-t-blue-500" />
                            <p className="mt-3 text-sm text-slate-400">
                                Loading chat messages...
                            </p>
                        </div>
                    ) : chatMessages.length === 0 ? (
                        <p className="py-12 text-center text-sm text-slate-400">
                            No messages yet. Start the conversation!
                        </p>
                    ) : (
                        chatMessages.map((message, index) => {
                            const currentUser = JSON.parse(
                                localStorage.getItem("krikbuzz_user") || "{}"
                            );

                            const currentUserId = String(
                                currentUser.id || currentUser._id || ""
                            );

                            const messageUserId = String(
                                message.user?._id ||
                                message.user?.id ||
                                message.user ||
                                ""
                            );

                            const isOwnMessage =
                                messageUserId === currentUserId;

                            const reactions = message.reactions || [];
                            const emojis = ["❤️", "🔥", "😂", "👏", "😮"];

                            return (
                                <div
                                    key={message._id || index}
                                    className={`flex items-end gap-3 ${isOwnMessage
                                        ? "justify-end"
                                        : "justify-start"
                                        }`}
                                >
                                    {!isOwnMessage && (
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-purple-500/20 text-sm font-bold text-purple-400">
                                            {(message.user?.name ||
                                                message.name ||
                                                "F")
                                                .charAt(0)
                                                .toUpperCase()}
                                        </div>
                                    )}

                                    <div
                                        className={`max-w-[85%] rounded-xl border p-4 ${isOwnMessage
                                            ? "border-blue-500/20 bg-blue-600/15"
                                            : "border-white/5 bg-[#0c1220]"
                                            }`}
                                    >
                                        {/* User Details */}
                                        <div className="mb-2 flex items-center justify-between gap-5">
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-semibold text-blue-400">
                                                    {message.user?.name ||
                                                        message.name ||
                                                        "Fan"}
                                                </span>

                                                {message.user?.role === "admin" && (
                                                    <span className="rounded-full bg-purple-500/15 px-2 py-0.5 text-[10px] font-bold text-purple-400">
                                                        ADMIN
                                                    </span>
                                                )}
                                            </div>

                                            <span className="text-xs text-slate-500">
                                                {message.createdAt
                                                    ? new Date(
                                                        message.createdAt
                                                    ).toLocaleString([], {
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                        day: "2-digit",
                                                        month: "short"
                                                    })
                                                    : "Just now"}
                                            </span>
                                        </div>

                                        {/* Message Text */}
                                        <p className="wrap-break-word text-sm leading-6 text-slate-200">
                                            {message.text}
                                        </p>

                                        {/* Emoji Reactions */}
                                        <div className="relative mt-3 flex flex-wrap items-center gap-2">
                                            {emojis.map((emoji) => {
                                                const count = reactions.filter(
                                                    (reaction) =>
                                                        reaction.emoji === emoji
                                                ).length;

                                                const reactedByMe =
                                                    reactions.some(
                                                        (reaction) =>
                                                            reaction.emoji === emoji &&
                                                            String(
                                                                reaction.user?._id ||
                                                                reaction.user?.id ||
                                                                reaction.user
                                                            ) === currentUserId
                                                    );

                                                if (count === 0) return null;

                                                return (
                                                    <button
                                                        key={emoji}
                                                        type="button"
                                                        onClick={() =>
                                                            handleReaction(
                                                                message._id,
                                                                emoji
                                                            )
                                                        }
                                                        className={`flex items-center gap-1 rounded-full border px-2 py-1 text-xs transition-all duration-200 hover:scale-110 active:scale-95 ${reactedByMe
                                                            ? "border-blue-500 bg-blue-500/20 shadow-lg shadow-blue-500/10"
                                                            : "border-white/10 bg-white/5"
                                                            }`}
                                                    >
                                                        {emoji}
                                                        <span>{count}</span>
                                                    </button>
                                                );
                                            })}

                                            {/* Reaction Picker */}
                                            <div
                                                className="relative"
                                                data-reaction-picker
                                            >
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setActiveReactionPicker(
                                                            activeReactionPicker === message._id
                                                                ? null
                                                                : message._id
                                                        )
                                                    }
                                                    className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-sm hover:bg-white/10"
                                                >
                                                    😊
                                                </button>

                                                {activeReactionPicker === message._id && (
                                                    <div
                                                        className={`absolute bottom-10 ${isOwnMessage
                                                            ? "right-0"
                                                            : "left-0"
                                                            } z-50 flex items-center gap-2 whitespace-nowrap rounded-2xl border border-white/15 bg-slate-900/90 px-3 py-2 shadow-2xl shadow-black/40 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-200`}
                                                    >
                                                        {emojis.map((emoji) => (
                                                            <button
                                                                key={emoji}
                                                                type="button"
                                                                onClick={() => {
                                                                    handleReaction(
                                                                        message._id,
                                                                        emoji
                                                                    );
                                                                    setActiveReactionPicker(null);
                                                                }}
                                                                className="flex h-9 w-9 items-center justify-center rounded-full text-xl transition-all duration-200 hover:scale-125 hover:bg-white/10 active:scale-90"
                                                            >
                                                                {emoji}
                                                            </button>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {isOwnMessage && (
                                            <div className="mt-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-500/20 text-sm font-bold text-blue-400">
                                                {(currentUser.name || "Y")
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </div>
                                        )}
                                    </div>

                                    {isOwnMessage && (
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-500/20 text-sm font-bold text-blue-400">
                                            {(currentUser.name || "Y")
                                                .charAt(0)
                                                .toUpperCase()}
                                        </div>
                                    )}
                                </div>
                            );
                        })
                    )}

                    {/* Typing Indicator */}
                    {typingUser && (
                        <div className="px-4 py-2 text-xs text-blue-400">
                            <span className="mr-2 inline-flex gap-1">
                                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-400" />
                                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-400 [animation-delay:150ms]" />
                                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-blue-400 [animation-delay:300ms]" />
                            </span>
                            {typingUser} is typing...
                        </div>
                    )}

                    <div ref={chatEndRef} />
                </div>

                {/* Chat Error */}
                {chatError && (
                    <p className="mx-5 mb-3 rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
                        {chatError}
                    </p>
                )}

                {/* Send Message Form */}
                <form
                    onSubmit={handleSendChat}
                    className="flex flex-wrap items-center gap-3 border-t border-white/10 p-4"
                >
                    <input
                        type="text"
                        aria-label="Write a message to the live cricket chat"
                        value={chatText}
                        onChange={(e) => {
                            setChatText(e.target.value);

                            if (e.target.value.trim()) {
                                handleTyping();
                            }
                        }}
                        placeholder="Share your thoughts about the match..."
                        maxLength={500}
                        className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#0c1220] px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                    />

                    <span className="text-xs text-slate-500">
                        {chatText.length}/500
                    </span>

                    <button
                        type="submit"
                        aria-label={
                            chatLoading ? "Sending message" : "Send message"
                        }
                        disabled={chatLoading || !chatText.trim()}
                        className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold hover:bg-blue-500 disabled:opacity-50"
                    >
                        {chatLoading ? (
                            <span className="flex items-center gap-2">
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                Sending...
                            </span>
                        ) : (
                            <span className="flex items-center gap-2">
                                <MessageCircle size={17} />
                                Send
                            </span>
                        )}
                    </button>

                    {messageStatus && (
                        <p
                            className="w-full text-right text-xs text-slate-400"
                            role="status"
                        >
                            {messageStatus}
                        </p>
                    )}
                </form>
            </div>
        </section>
    );
}

export default FanCommunity;
