# 🏏 Krikbuzz Live – Frontend

The frontend application for **Krikbuzz Live**, a real-time cricket match centre built using React and Vite.

It provides live cricket scores, ball-by-ball updates, fan predictions, leaderboards, community chat, and AI-powered match assistance through a responsive interface.

## 🌐 Live Application

**Frontend:** https://krikbuzz-live-beige.vercel.app/

**GitHub Repository:** https://github.com/shubhamHaral/krikbuzz-live

## 🛠️ Tech Stack

- React
- Vite
- JavaScript
- Tailwind CSS
- Axios
- WebSocket
- Lucide React

## 🚀 Features

### Live Match Centre
- Live cricket scoreboard.
- Real-time ball-by-ball updates.
- Runs, wickets, overs, and run rate.
- Live match statistics.

### Fan Predictions
- Upcoming-over run predictions.
- Prediction buckets: 0–5, 6–10, and 11+.
- Prediction scoring and leaderboard.

### Fan Community
- Real-time community chat.
- Typing indicators.
- Message reactions.
- Chat rate limiting and moderation.

### AI Features
- Ask Match AI.
- AI-powered cricket commentary.
- Match-related assistance.

### User Experience
- User authentication.
- Responsive desktop and mobile interface.
- Live connection status.
- Interactive application navigation.

## ⚙️ Getting Started

### Prerequisites

- Node.js
- npm
- Running Krikbuzz Live backend

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the client root directory.

For local development:

```env
VITE_API_URL=http://localhost:5000/api
VITE_WS_URL=ws://localhost:5000/ws?matchId=demo
```

For production deployment:

```env
VITE_API_URL=https://krikbuzz-live-backend-sxdh.onrender.com/api
VITE_WS_URL=wss://krikbuzz-live-backend-sxdh.onrender.com/ws?matchId=demo
```

### 3. Start development server

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

### 4. Build for production

```bash
npm run build
```

### 5. Preview production build

```bash
npm run preview
```

## 🔗 Backend Integration

The frontend communicates with the Krikbuzz Live backend using:

- REST APIs for authentication, match data, predictions, chat, and AI assistance.
- WebSockets for real-time match events, chat updates, and connection handling.

**Backend URL:** https://krikbuzz-live-backend-sxdh.onrender.com

For backend installation and configuration, see the main project README.

## 📁 Frontend Structure

```text
client/
│
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── ...
│
├── .env.example
├── package.json
└── README.md
```

*Note: The structure above is a high-level overview; actual folders may vary.*

## 🚀 Deployment

The frontend is deployed using **Vercel**.

Production environment variables are configured through the Vercel project settings.

Live URL: https://krikbuzz-live-beige.vercel.app/

## 👨‍💻 Project

**Krikbuzz Live**  
Full Stack Developer Assessment Project.

Developer GitHub: https://github.com/shubhamHaral

---

Built with React, Vite, and Tailwind CSS.