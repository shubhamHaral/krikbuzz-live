# 🏏 Krikbuzz Live – Backend

The backend API and real-time server for **Krikbuzz Live**, a full-stack cricket match centre built using Node.js, Express.js, MongoDB, and WebSockets.

It manages authentication, match data, ball-by-ball updates, fan predictions, community chat, and AI-powered features.

## 🌐 Deployment

- Backend: https://krikbuzz-live-backend-sxdh.onrender.com
- Frontend: https://krikbuzz-live-beige.vercel.app/
- GitHub Repository: https://github.com/shubhamHaral/krikbuzz-live

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- WebSocket (`ws`)
- JSON Web Token (JWT)
- bcrypt
- Google Gemini API

## 🚀 Features

### Authentication and Authorization

- User registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Fan and admin role authorization.
- Protected backend routes.

### Live Match Management

- Live match data.
- Ball-by-ball records.
- Automatic demo match simulator.
- Score and match statistics.
- Persistent match data using MongoDB.

### Real-Time Communication

- WebSocket connections.
- Live ball events.
- Match updates.
- Commentary events.
- Chat and leaderboard updates.
- Reconnection replay using sequence numbers.

### Fan Predictions

- Upcoming-over run predictions.
- Prediction categories: 0–5, 6–10, and 11+.
- Automatic prediction locking.
- Prediction scoring.
- Leaderboard management.

### Fan Community

- Real-time chat.
- Typing indicators.
- Message reactions.
- Chat rate limiting.
- AI-assisted message moderation.
- Local rule-based moderation fallback when Gemini is unavailable.

### AI Integration

- AI-generated ball commentary.
- Ask Match AI.
- Match-related answers based on available match data.
- Fallback handling when Gemini is unavailable.

## ⚙️ Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB local installation or MongoDB Atlas account
- Google Gemini API key (for AI integration)

### 1. Clone the repository

```bash
git clone https://github.com/shubhamHaral/krikbuzz-live.git
cd krikbuzz-live/server
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the server root directory using `.env.example` as a reference.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_supported_gemini_model
```

Use the exact environment variable names documented in the project's `.env.example` and application code.

Never commit actual database credentials, API keys, JWT secrets, or `.env` files.

### 4. Start the backend

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

The local backend is available at:

```text
http://localhost:5000
```

## 🔗 API Endpoints

### Health Check

| Method | Endpoint      | Purpose              |
| ------ | ------------- | -------------------- |
| GET    | `/api/health` | Backend health check |

### Authentication

| Method | Endpoint           | Purpose         |
| ------ | ------------------ | --------------- |
| POST   | `/api/auth/signup` | Register a user |
| POST   | `/api/auth/login`  | User login      |

### Matches

| Method | Endpoint                         | Purpose               |
| ------ | -------------------------------- | --------------------- |
| GET    | `/api/matches`                   | Retrieve matches      |
| GET    | `/api/matches/:id/balls?since=0` | Retrieve ball records |

### Predictions

| Method | Endpoint                       | Purpose              |
| ------ | ------------------------------ | -------------------- |
| POST   | `/api/matches/:id/predictions` | Submit prediction    |
| GET    | `/api/matches/:id/leaderboard` | Retrieve leaderboard |

### Community Chat

| Method | Endpoint                | Purpose                |
| ------ | ----------------------- | ---------------------- |
| POST   | `/api/matches/:id/chat` | Send a chat message    |
| GET    | `/api/matches/:id/chat` | Retrieve chat messages |

### Ask Match AI

| Method | Endpoint               | Purpose                      |
| ------ | ---------------------- | ---------------------------- |
| POST   | `/api/matches/:id/ask` | Ask a match-related question |

### Match Simulation

| Method | Endpoint                     | Purpose                          |
| ------ | ---------------------------- | -------------------------------- |
| POST   | `/api/matches/demo/simulate` | Simulate a delivery (admin only) |

## 🔌 WebSocket

### Local Development

```text
ws://localhost:5000/ws?matchId=demo&since=0
```

### Production

```text
wss://krikbuzz-live-backend-sxdh.onrender.com/ws?matchId=demo&since=0
```

The WebSocket server broadcasts real-time events, including ball updates, match updates, commentary, chat, typing indicators, online counts, and leaderboard updates.

The `since` parameter supports replaying missed ball events after reconnection.

## 🏏 Demo Match Simulator

The backend maintains a demo match with the match ID:

```text
demo
```

The simulator generates cricket deliveries continuously and stores match updates in MongoDB.

## 🤖 AI Fallback Handling

The application includes fallback mechanisms for AI service failures:

- Alternative commentary when Gemini is unavailable.
- Fallback responses for Ask Match AI.
- Local rule-based moderation when Gemini is unavailable.

## 🔐 Security

- Password hashing using bcrypt.
- JWT-based authentication.
- Role-based access control.
- Protected API routes.
- Chat message validation and rate limiting.
- Environment-based secret management.
- AI-assisted chat moderation.

## ☁️ Deployment

The backend is deployed using **Render** and connects to **MongoDB Atlas** for persistent data storage.

Production environment variables are configured through the Render dashboard.

**Production API:** https://krikbuzz-live-backend-sxdh.onrender.com/api/health

## 👨‍💻 Project

**Krikbuzz Live**  
Full Stack Developer Assessment Project.

Developer GitHub: https://github.com/shubhamHaral

---

Built with Node.js, Express.js, MongoDB, WebSockets, and Google Gemini AI.
