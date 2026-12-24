# Krikbuzz Live – Backend

Backend API and real-time server for Krikbuzz Live, a cricket match centre built using Node.js, Express.js, MongoDB, and WebSockets.

## Tech Stack

- Node.js
- Express.js
- MongoDB and Mongoose
- WebSocket (`ws`)
- JSON Web Token (JWT) authentication
- bcrypt password hashing
- Google Gemini AI

## Features

- User registration and login
- JWT-based authentication
- Fan and admin role authorization
- Live match and ball-by-ball data
- Automatic demo match simulator
- Real-time updates through WebSockets
- Fan predictions and scoring
- Prediction leaderboard
- Real-time fan community chat
- Chat message rate limiting
- AI-based chat moderation
- AI-generated ball commentary
- Ask Match AI with match-related answers

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the server root directory.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

Do not commit your actual `.env` file or secret credentials to GitHub.

### 3. Start the backend

```bash
npm start
```

If your project uses a development script:

```bash
npm run dev
```

## API Endpoints

### Health Check

- `GET /api/health`

### Authentication

- `POST /api/auth/signup`
- `POST /api/auth/login`

### Matches

- `GET /api/matches`
- `GET /api/matches/:id/balls?since=<seq>`

### Predictions

- `POST /api/matches/:id/predictions`
- `GET /api/matches/:id/leaderboard`

### Chat

- `POST /api/matches/:id/chat`
- `GET /api/matches/:id/chat`

### Ask Match AI

- `POST /api/matches/:id/ask`

### Simulation

- `POST /api/matches/demo/simulate` (admin only)

## WebSocket

Connect to:

```text
ws://localhost:5000/ws?matchId=demo&since=0
```

The server broadcasts ball events and other real-time match updates to connected clients.

The `since` parameter supports receiving missed ball events after reconnecting.

## Demo Match

The backend automatically maintains a demo cricket match with match ID `demo`. The simulator generates deliveries continuously for live match updates.

## Security

- Password hashing
- JWT authentication
- Role-based access control
- Chat rate limiting
- AI-based chat moderation

## Project

**Krikbuzz Live** – Full Stack Developer Assessment Project.
