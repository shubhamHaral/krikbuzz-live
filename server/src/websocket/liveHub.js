
const { WebSocketServer } = require("ws");
const { URL } = require("url");

const Match = require("../models/Match");
const Ball = require("../models/Ball");

const rooms = new Map();
const broadcastOnlineCount = (roomId) => {
    const clients = rooms.get(roomId);

    if (!clients) return;

    const event = {
        type: "online_count",
        count: clients.size
    };

    for (const client of clients) {
        sendEvent(client, event);
    }
};

const sendEvent = (client, event) => {
    if (client.readyState !== 1) return;

    client.send(JSON.stringify(event));
};

const sendBall = (client, ball) => {
    sendEvent(client, {
        type: "ball",
        seq: ball.seq,
        ball
    });
};

const broadcastBall = (ball) => {
    const matchId = ball.match.toString();
    const clients = rooms.get(matchId);

    if (!clients) return;

    for (const client of clients) {
        if (client.replaying) {
            client.pending.push(ball);
        } else if (ball.seq > client.lastSeq) {
            sendBall(client, ball);
            client.lastSeq = ball.seq;
        }
    }
};


const broadcastMatchUpdate = (match) => {
    const matchId = match._id.toString();
    const clients = rooms.get(matchId);

    if (!clients) return;

    const event = {
        type: "match_update",
        match
    };

    for (const client of clients) {
        sendEvent(client, event);
    }
};

// Broadcast AI commentary.
const broadcastCommentary = (ball) => {
    const matchId = ball.match.toString();
    const clients = rooms.get(matchId);

    if (!clients || !ball.commentary) return;

    const event = {
        type: "commentary",
        seq: ball.seq,
        commentary: ball.commentary
    };

    for (const client of clients) {
        sendEvent(client, event);
    }
};

// Broadcast approved fan chat messages.
const broadcastChat = (message) => {
    const matchId = message.match.toString();
    const clients = rooms.get(matchId);

    if (!clients) return;

    const event = {
        type: "chat",
        chat: message
    };

    for (const client of clients) {
        sendEvent(client, event);
    }
};

// Broadcast fan typing status.
const broadcastTyping = (roomId, user) => {
    const clients = rooms.get(roomId);

    if (!clients) return;

    const event = {
        type: "typing",
        user
    };

    for (const client of clients) {
        sendEvent(client, event);
    }
};


// Broadcast live prediction leaderboard.
const broadcastLeaderboard = (roomId, leaderboard) => {
    const clients = rooms.get(roomId);

    if (!clients) return;

    const event = {
        type: "leaderboard",
        leaderboard
    };

    for (const client of clients) {
        sendEvent(client, event);
    }
};


const attachWebSocket = (httpServer) => {
    const wss = new WebSocketServer({ noServer: true });

    httpServer.on("upgrade", (request, socket, head) => {
        const url = new URL(request.url, "http://localhost");

        if (url.pathname !== "/ws") {
            socket.destroy();
            return;
        }

        wss.handleUpgrade(request, socket, head, (ws) => {
            wss.emit("connection", ws, request);
        });
    });

    wss.on("connection", async (ws, request) => {
        try {
            const url = new URL(request.url, "http://localhost");

            const matchKey = url.searchParams.get("matchId");
            const sinceValue = url.searchParams.get("since") || "0";
            const since = Number(sinceValue);

            if (
                !matchKey ||
                !Number.isSafeInteger(since) ||
                since < 0
            ) {
                ws.close(1008, "Invalid matchId or sequence");
                return;
            }

            const match = await Match.findOne({ matchKey });

            if (!match) {
                ws.close(1008, "Match not found");
                return;
            }

            if (since > match.lastBallSeq) {
                ws.close(1008, "Invalid sequence number");
                return;
            }
            const roomId = match._id.toString();

            if (!rooms.has(roomId)) {
                rooms.set(roomId, new Set());
            }

            const clients = rooms.get(roomId);

            ws.replaying = true;
            ws.pending = [];
            ws.lastSeq = since;

            clients.add(ws);
            broadcastOnlineCount(roomId);

            ws.on("close", () => {
                clients.delete(ws);

                if (clients.size === 0) {
                    rooms.delete(roomId);
                } else {
                    broadcastOnlineCount(roomId);
                }
            });

            const missedBalls = await Ball.find({
                match: match._id,
                seq: { $gt: since }
            }).sort({ seq: 1 }).lean();

            for (const ball of missedBalls) {
                if (ws.readyState !== 1) return;

                if (ball.seq > ws.lastSeq) {
                    sendBall(ws, ball);
                    ws.lastSeq = ball.seq;
                }
            }

            ws.pending.sort((a, b) => a.seq - b.seq);

            for (const ball of ws.pending) {
                if (ws.readyState !== 1) return;

                if (ball.seq > ws.lastSeq) {
                    sendBall(ws, ball);
                    ws.lastSeq = ball.seq;
                }
            }

            ws.pending = [];
            ws.replaying = false;

            console.log(`WebSocket connected: ${matchKey}`);

        } catch (error) {
            console.error("WebSocket error:", error.message);
            ws.close(1011, "Server error");
        }
    });

    return wss;
};

module.exports = {
    attachWebSocket,
    broadcastBall,
    broadcastMatchUpdate,
    broadcastCommentary,
    broadcastChat,
    broadcastTyping,
    broadcastLeaderboard
};
