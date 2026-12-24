
require("dotenv").config();

const http = require("http");
const app = require("./app");
const connectDB = require("./config/db");

const { createDemoMatch } = require("./services/matchService");
const { startSimulator } = require("./services/simulator");
const { attachWebSocket } = require("./websocket/liveHub");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        const match = await createDemoMatch();

        // Create HTTP server
        const server = http.createServer(app);

        // Attach native WebSocket server
        attachWebSocket(server);

        server.listen(PORT, () => {
            console.log(`Krikbuzz Live server running on port ${PORT}`);
            console.log("WebSocket endpoint: ws://localhost:" + PORT + "/ws");

            startSimulator(match._id);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
