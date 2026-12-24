
const WebSocket = require("ws");

const ws = new WebSocket(
    "ws://localhost:5000/ws?matchId=demo&since=995"
);

ws.on("open", () => {
    console.log("Connected to Krikbuzz WebSocket!");
    console.log("Listening for ball, commentary and chat events...");
});

ws.on("message", (data) => {
    try {
        const event = JSON.parse(data.toString());

        if (event.type === "ball") {
            console.log(
                `BALL | Seq: ${event.seq} | Runs: ${event.ball.totalRuns}`
            );
        }

        if (event.type === "commentary") {
            console.log(
                `COMMENTARY | Seq: ${event.seq} | ${event.commentary}`
            );
        }

        if (event.type === "chat") {
            console.log(
                `CHAT | ${event.chat.user?.name || "Fan"}: ${event.chat.text}`
            );
        }
    } catch (error) {
        console.error("Invalid WebSocket message:", error.message);
    }
});

ws.on("error", (error) => {
    console.error("WebSocket error:", error.message);
});

ws.on("close", () => {
    console.log("WebSocket disconnected.");
});

setTimeout(() => {
    ws.close();
    process.exit(0);
}, 30000);
