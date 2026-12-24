# 🏏 Krikbuzz Live

**A Real-Time Cricket Match Centre with AI-Powered Features**

Krikbuzz Live is a full-stack cricket match application that provides real-time scores, ball-by-ball updates, fan predictions, leaderboards, community chat and AI-powered match assistance.

Built as a Full Stack Developer assessment project.

## 🚀 Features

### Live Match Centre

- Live cricket scoreboard.
- Real-time ball-by-ball updates.
- Runs, wickets, overs and run rate.
- Continuous demo match simulator.

### Fan Predictions

- Predict the next over's total runs.
- Prediction buckets: 0–5, 6–10 and 11+.
- Automatic prediction locking and scoring.
- Live prediction leaderboard.

### Fan Community

- Real-time fan chat.
- Typing indicators.
- Message reactions.
- Chat rate limiting.
- AI-based message moderation.

### AI Features

- Ask Match AI for match-related information.
- AI-generated ball commentary.
- Match-data-grounded answers.
- Fallback handling when Gemini is unavailable.

### Authentication

- User signup and login.
- JWT authentication.
- Fan and admin roles.
- Protected backend routes.

## 🛠️ Technology Stack

| Area           | Technologies                  |
| -------------- | ----------------------------- |
| Frontend       | React, Vite, JavaScript       |
| Styling        | Tailwind CSS                  |
| Backend        | Node.js, Express.js           |
| Database       | MongoDB, Mongoose             |
| Authentication | JWT, bcrypt                   |
| Real-time      | WebSocket (`ws`)              |
| AI             | Google Gemini API             |
| Development    | Git, GitHub, Postman, VS Code |

## 📁 Project Structure

```text
Krikbuzz-Live/
│
├── client/
│   ├── src/
│   ├── public/
│   ├── .env.example
│   ├── README.md
│   └── package.json
│
├── server/
│   ├── src/
│   ├── .env.example
│   ├── README.md
│   └── package.json
│
├── README.md
└── ARCHITECTURE.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB database
- Google Gemini API key (for AI integration)

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd krikbuzz-live
```

### 2. Setup the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder using `.env.example`.

Configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

Start the backend:

```bash
npm run dev
```

### 3. Setup the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file using the client `.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_WS_URL=ws://localhost:5000/ws?matchId=demo
```

Start the frontend:

```bash
npm run dev
```

Open the local URL shown by Vite, usually:

```text
http://localhost:5173
```

## 🔗 API Endpoints

| Method | Endpoint                             | Purpose                          |
| ------ | ------------------------------------ | -------------------------------- |
| GET    | `/api/health`                        | Backend health check             |
| POST   | `/api/auth/signup`                   | Register a user                  |
| POST   | `/api/auth/login`                    | User login                       |
| GET    | `/api/matches`                       | Get matches                      |
| GET    | `/api/matches/:id/balls?since=<seq>` | Get ball records                 |
| POST   | `/api/matches/:id/predictions`       | Submit prediction                |
| GET    | `/api/matches/:id/leaderboard`       | Get leaderboard                  |
| POST   | `/api/matches/:id/chat`              | Send chat message                |
| GET    | `/api/matches/:id/chat`              | Get chat messages                |
| POST   | `/api/matches/:id/ask`               | Ask Match AI                     |
| POST   | `/api/matches/demo/simulate`         | Simulate a delivery (admin only) |

### WebSocket

```text
/ws?matchId=demo&since=0
```

The WebSocket connection delivers real-time match events and supports replaying missed ball events using sequence numbers.

## 🧪 Test Accounts

Use the following accounts for application testing.

| Role  | Email                      | Password                  |
| ----- | -------------------------- | ------------------------- |
| Fan   | [Add verified test email]  | [Add test password]       |
| Admin | [Add verified admin email] | [Add admin test password] |

Replace the placeholders with working test credentials before submission. Do not publish personal account passwords.

## 📊 Feature Implementation Status

| Feature                     | Status      |
| --------------------------- | ----------- |
| User signup and login       | Implemented |
| JWT authentication          | Implemented |
| Role-based authorization    | Implemented |
| Live scoreboard             | Implemented |
| Ball-by-ball updates        | Implemented |
| WebSocket communication     | Implemented |
| Prediction system           | Implemented |
| Prediction scoring          | Implemented |
| Leaderboard                 | Implemented |
| Fan community chat          | Implemented |
| Chat rate limiting          | Implemented |
| AI chat moderation          | Implemented |
| Ask Match AI                | Implemented |
| AI commentary with fallback | Implemented |
| Demo match simulator        | Implemented |
| Responsive frontend         | Implemented |

## 🤖 AI Usage Log

Google Gemini AI is integrated into the application for:

1. **AI Commentary:** Generates cricket commentary based on delivery information.
2. **Ask Match AI:** Answers questions using available match information.
3. **Chat Moderation:** Checks messages for harmful or abusive content.

### AI Fallback Handling

- Fallback commentary is used when Gemini is unavailable.
- Unsupported match questions receive an unavailable-information response.
- Chat messages are rejected when AI moderation is unavailable.

AI responses are designed to use available match information rather than inventing match facts.

## 🏗️ Architecture

For the system architecture diagram, database data model, application data flow and technical trade-offs, see:

[`ARCHITECTURE.md`](ARCHITECTURE.md)

## 🌐 Live Demo

**Frontend:** [Add deployed frontend URL]

**Backend:** [Add deployed backend URL]

## 🧪 Testing

The application has been tested for:

- User authentication.
- Fan and admin access restrictions.
- Scoreboard calculations.
- Ball-by-ball updates.
- Prediction submission and scoring.
- Leaderboard points.
- Real-time chat.
- Chat rate limiting.
- Ask Match AI responses.
- Responsive frontend layout.

## 🔐 Environment Variables

Environment variables are documented in:

- `client/.env.example`
- `server/.env.example`

Never commit actual `.env` files, API keys, database credentials or JWT secrets.

## 👨‍💻 Developer

**Project:** Krikbuzz Live

**Type:** Full Stack Developer Assessment Project

**GitHub:** https://github.com/shubhamHaral

---

Built with React, Node.js, MongoDB, WebSockets and Google Gemini AI.
