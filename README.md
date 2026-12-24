# 🏏 Krikbuzz Live

A Real-Time Cricket Match Centre with AI-Powered Features**

Krikbuzz Live is a full-stack cricket match application that brings live match updates, ball-by-ball commentary, fan predictions, leaderboards, community interaction, and AI-powered match assistance into one platform.

Built as a Full Stack Developer assessment project.

## 🌐 Live Application

- Frontend: https://krikbuzz-live-beige.vercel.app/
- Backend: https://krikbuzz-live-backend-sxdh.onrender.com
- GitHub Repository:** https://github.com/shubhamHaral/krikbuzz-live

## 🚀 Features

### 1. Live Match Centre
- Live cricket scoreboard.
- Real-time ball-by-ball updates.
- Runs, wickets, overs, and run rate.
- Continuous demo match simulator.
- Live match event updates through WebSockets.

### 2. Fan Predictions
- Predict the total runs in the upcoming over.
- Prediction categories: 0–5, 6–10, and 11+.
- Automatic prediction locking.
- Prediction result calculation and scoring.
- Leaderboard based on prediction performance.

### 3. Fan Community
- Real-time fan chat.
- Typing indicators.
- Message reactions.
- Chat rate limiting.
- AI-assisted message moderation.
- Local rule-based moderation fallback when Gemini is unavailable.

### 4. AI-Powered Features
- Ask Match AI for match-related questions.
- AI-generated ball commentary.
- Answers based on available match information.
- Fallback responses when the AI service is unavailable.

### 5. Authentication and Authorization
- User registration and login.
- JWT-based authentication.
- Password hashing.
- Fan and admin roles.
- Protected backend routes.

## 🛠️ Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| Real-time Communication | WebSocket (`ws`) |
| AI Integration | Google Gemini API |
| API Testing | Postman |
| Development Tools | Git, GitHub, VS Code |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |

## 📁 Project Structure

```text
krikbuzz-live/
│
├── client/
│   ├── public/
│   ├── src/
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── scripts/
│   ├── .env.example
│   └── package.json
│
├── ARCHITECTURE.md
├── README.md
└── .gitignore
```

## ⚙️ Local Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB (local MongoDB or MongoDB Atlas)
- Google Gemini API key (for AI integration)

### 1. Clone the repository

```bash
git clone https://github.com/shubhamHaral/krikbuzz-live.git
cd krikbuzz-live
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory using `.env.example`.

Configure your MongoDB connection, JWT secret, and Gemini API credentials using the variable names documented in that example file.

### 3. Start the backend

```bash
npm run dev
```

The backend runs locally on:

```text
http://localhost:5000
```

### 4. Configure the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory using `.env.example`.

For local development, configure:

```env
VITE_API_URL=http://localhost:5000/api
VITE_WS_URL=ws://localhost:5000/ws?matchId=demo
```

### 5. Start the frontend

```bash
npm run dev
```

Open the URL displayed by Vite, usually:

```text
http://localhost:5173
```

## 🔗 API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Backend health check |
| POST | `/api/auth/signup` | Register a user |
| POST | `/api/auth/login` | User login |
| GET | `/api/matches` | Retrieve matches |
| GET | `/api/matches/:id/balls?since=0` | Retrieve ball records |
| POST | `/api/matches/:id/predictions` | Submit a prediction |
| GET | `/api/matches/:id/leaderboard` | Retrieve leaderboard |
| POST | `/api/matches/:id/chat` | Send a chat message |
| GET | `/api/matches/:id/chat` | Retrieve chat messages |
| POST | `/api/matches/:id/ask` | Ask Match AI |
| POST | `/api/matches/demo/simulate` | Simulate a delivery (admin only) |

### WebSocket

```text
/ws?matchId=demo&since=0
```

WebSocket communication supports real-time match events and replay of missed ball events using sequence numbers.

## 🤖 AI Integration

Google Gemini is integrated into three main application features:

1. AI Commentary: Generates commentary based on match delivery information.
2. Ask Match AI: Answers cricket-related questions using available match information.
3. Chat Moderation: Helps identify harmful or abusive messages.

### AI Fallback Handling

The application includes fallback handling for AI service failures:

- Fallback commentary when Gemini is unavailable.
- Alternative responses when AI match assistance is unavailable.
- Local rule-based moderation when Gemini cannot be reached.
- Harmful messages matching configured moderation rules are blocked.

AI-generated answers should use available match data rather than inventing match statistics.

## 🏗️ System Architecture

The application uses a React frontend connected to an Express backend through REST APIs and WebSockets.

MongoDB stores application data, including users, matches, ball records, predictions, and chat messages.

For the architecture diagram, database models, application data flow, and technical details, see:

[ARCHITECTURE.md](ARCHITECTURE.md)

## 🧪 Testing

The project includes development and manual testing of:

- User registration and login.
- Authentication and role-based access.
- Live scoreboard calculations.
- Ball-by-ball updates.
- WebSocket communication.
- Prediction submission and scoring.
- Leaderboard functionality.
- Fan community chat.
- Chat rate limiting and moderation.
- Ask Match AI.
- AI fallback handling.
- Responsive frontend navigation.

Individual features should be re-tested against the deployed application before final submission.

## ☁️ Deployment

### Frontend
Deployed using Vercel.

Production environment variables:

```env
VITE_API_URL=https://krikbuzz-live-backend-sxdh.onrender.com/api
VITE_WS_URL=wss://krikbuzz-live-backend-sxdh.onrender.com/ws?matchId=demo
```

### Backend
Deployed using Render.

The backend connects to MongoDB Atlas for persistent database storage.

Configure production environment variables in the Render dashboard. Never expose database credentials, API keys, or JWT secrets in the repository.

## 🔐 Security

- JWT-based authentication.
- Hashed user passwords.
- Role-based route protection.
- Chat message validation and rate limiting.
- Environment variables for sensitive credentials.
- No real `.env` files or secrets should be committed to GitHub.

## 👨‍💻 Developer

Project: Krikbuzz Live  
Project Type: Full Stack Developer Assessment  
GitHub: https://github.com/shubhamHaral

---
Built with React, Node.js, Express, MongoDB, WebSockets, and Google Gemini AI.