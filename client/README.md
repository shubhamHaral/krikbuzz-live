# Krikbuzz Live – Frontend

A real-time cricket match centre built with React and Vite. It provides live score updates, ball-by-ball commentary, fan predictions, leaderboards, community chat, and an AI-powered match assistant.

## Tech Stack

- React
- Vite
- JavaScript
- Tailwind CSS
- WebSocket
- Axios
- Lucide React

## Features

- Live cricket scoreboard
- Real-time ball-by-ball updates
- Live match statistics
- Fan predictions and scoring
- Prediction leaderboard
- Real-time fan community chat
- Ask Match AI
- Responsive interface for desktop and mobile
- User authentication

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the client root directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_WS_URL=ws://localhost:5000/ws?matchId=demo
```

Update these values when using a deployed backend.

### 3. Start development server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

### 5. Preview production build

```bash
npm run preview
```

## Backend

The frontend communicates with the Krikbuzz Live Node.js backend through REST APIs and WebSockets.

See the main project README and `ARCHITECTURE.md` for backend setup and system design.

## Project

**Krikbuzz Live** – Full Stack Developer Assessment Project.
