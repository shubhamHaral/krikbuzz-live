# Krikbuzz Live – System Architecture

## 1. Project Overview

Krikbuzz Live is a real-time cricket match centre built using React, Node.js, Express, MongoDB and Google Gemini AI.

It provides live cricket scores, ball-by-ball updates, fan predictions, leaderboards, real-time community chat and AI-powered match assistance.

## 2. System Architecture Diagram

```mermaid
flowchart TB
    U["Fan / Admin"]

    subgraph CLIENT["Frontend - React + Vite"]
        UI["Krikbuzz Live Interface"]
        SC["Live Scoreboard"]
        PR["Predictions"]
        LB["Leaderboard"]
        CH["Fan Community Chat"]
        ASK["Ask Match AI"]
    end

    subgraph SERVER["Backend - Node.js + Express"]
        API["REST API"]
        AUTH["Authentication & Authorization"]
        ME["Match & Scoring Engine"]
        PE["Prediction Service"]
        CE["Chat & Moderation Service"]
        AI["AI Assistant & Commentary"]
        SIM["Demo Match Simulator"]
        WS["WebSocket Live Hub"]
    end

    subgraph DB["MongoDB Database"]
        US[("Users")]
        MA[("Matches")]
        BA[("Balls")]
        PD[("Predictions")]
        MS[("Chat Messages")]
    end

    GEM["Google Gemini AI"]

    U --> UI
    UI --> SC
    UI --> PR
    UI --> LB
    UI --> CH
    UI --> ASK

    UI <-->|HTTP| API
    UI <-->|WebSocket| WS

    API --> AUTH
    API --> ME
    API --> PE
    API --> CE
    API --> AI

    AUTH <--> US
    ME <--> MA
    ME <--> BA
    PE <--> PD
    CE <--> MS

    SIM --> ME
    ME --> WS

    AI <--> GEM
    CE --> GEM
    AI --> BA

    WS -.-> SC
    WS -.-> CH
```

## 3. Technology Stack

### Frontend

- React
- Vite
- JavaScript
- Tailwind CSS
- Axios
- WebSocket

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- WebSocket (`ws`)

### AI Integration

- Google Gemini AI
- AI-generated cricket commentary
- AI-powered match question answering
- AI-based chat moderation

## 4. Database Data Model

| Collection | Main fields                                        | Purpose                          |
| ---------- | -------------------------------------------------- | -------------------------------- |
| User       | name, email, password, role                        | User accounts and authentication |
| Match      | matchKey, teams, status, innings                   | Match information                |
| Ball       | match, seq, innings, over, runs, extras, legalBall | Delivery records                 |
| Prediction | user, match, innings, over, bucket, points, status | Fan predictions and scoring      |
| Chat       | user, match, text, reactions                       | Fan community messages           |

### Relationships

- A match contains multiple ball records.
- A user can create multiple predictions.
- Predictions belong to a match and an over.
- Chat messages belong to users and matches.
- Match events are broadcast to connected clients through WebSockets.

## 5. Application Data Flow

### Live Match Updates

1. The demo simulator generates a cricket delivery.
2. The scoring engine processes the delivery.
3. Ball information is stored in MongoDB.
4. The scoreboard is updated.
5. WebSocket broadcasts the ball event.
6. Connected users receive live updates.

### Fan Predictions

1. A fan selects a run bucket for the upcoming over.
2. The backend validates and stores the prediction.
3. Predictions are locked when the over starts.
4. At the end of the over, predictions are scored.
5. The leaderboard is updated.

### AI Match Assistance

1. A user submits a match-related question.
2. The backend retrieves available match information.
3. The AI service generates an answer using available match facts.
4. The answer is returned to the frontend.
5. Unsupported questions receive an unavailable-information response.

### Fan Community Chat

1. A fan sends a message.
2. Authentication and rate limiting are applied.
3. The moderation service checks the message.
4. Accepted messages are stored and broadcast.
5. Other connected fans receive the message.

## 6. Technical Decisions and Trade-offs

| Decision            | Reason                                                             | Trade-off                                     |
| ------------------- | ------------------------------------------------------------------ | --------------------------------------------- |
| MongoDB             | Flexible storage for match events and chat                         | Requires careful data validation              |
| REST API            | Simple request-response communication                              | Not ideal for continuous live updates         |
| WebSockets          | Real-time updates without repeated polling                         | Requires connection and reconnection handling |
| JWT                 | Stateless authentication                                           | Token expiry and security must be handled     |
| Demo simulator      | Provides continuous match activity without an external cricket API | Does not represent a real live cricket match  |
| Gemini AI           | Supports commentary, Q&A and moderation                            | API availability and quota limitations        |
| Fallback commentary | Keeps match updates working when AI is unavailable                 | Less detailed than generated AI commentary    |

## 7. Security

- Passwords are hashed before storage.
- JWT authentication protects restricted endpoints.
- Role-based authorization separates fan and admin permissions.
- Chat messages have rate limiting and moderation.
- Secret credentials are stored in environment variables.

## 8. Conclusion

Krikbuzz Live combines real-time cricket updates, fan interaction and AI-powered features in a full-stack application.

The architecture separates frontend presentation, backend business logic, database persistence, real-time communication and AI integration to make the application easier to maintain and extend.
