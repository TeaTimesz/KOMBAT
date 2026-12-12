# KOMBAT

A turn-based hexagonal grid strategy game with programmable minion AI, real-time multiplayer lobbies, and multiple game modes (**Duel**, **Auto**, and **Solitaire**).

**Live App:** https://kombat-frontend-omega.vercel.app/

## Tech Stack

- **Frontend:** React 19, React Router v7, Monaco Editor (`@monaco-editor/react`), STOMP over SockJS (`@stomp/stompjs`, `sockjs-client`)
- **Backend:** Java 25, Spring Boot 4.2.0 (Spring WebMVC + WebSocket / STOMP), Lombok, Maven

## Features

- **Game Modes:**
  - **Duel:** Player vs. Player multiplayer with room creation and join codes
  - **Auto:** Automated bot-vs-bot / scripted matches
  - **Solitaire:** Single-player mode
- **Programmable Minion Strategies:** Write custom minion behavior scripts in the in-browser code editor, validated and executed by the backend strategy parser (`if`, `move`, `shoot`, `done`, budget/environment expressions, etc.).
- **Hexagonal Board & Economy:** Purchase hex tiles, spawn minions with configurable defense factors, manage turn/max budgets with interest, and battle on a hex grid.
- **Real-Time Sync:** Live lobby status and game state updates broadcast over WebSockets (`/ws`) using STOMP + SockJS.

## Project Structure

```text
KOMBAT/
├── backend/
│   ├── Dockerfile
│   ├── pom.xml
│   └── src/
│       ├── ConfigFile.txt        # Game balance & rules configuration
│       ├── Controller/           # Game loop & turn management
│       ├── GameState/            # Board, hexes, minions, players, config
│       ├── Parser/               # Strategy script lexer/parser/AST
│       ├── utils/                # Grid utilities
│       └── main/java/com/backend/
│           ├── config/           # CORS & WebSocket STOMP configuration
│           ├── controller/       # REST API (/api/game/*, /api/lobby/*)
│           ├── wsController/     # WebSocket handlers (/app/*, /topic/*)
│           ├── dto/              # Request/response DTOs
│           └── service/          # Session & game state services
└── frontend/
    ├── package.json
    ├── vercel.json               # SPA routing rewrites for Vercel
    └── src/
        ├── api/                  # REST & STOMP WebSocket clients (config.js)
        ├── page/                 # Game screens (Home, Lobby, HexGrid, Strategyinput, etc.)
        └── css/                  # Stylesheets
```

## Game Configuration

Game parameters can be tuned in `backend/src/ConfigFile.txt`:

```properties
spawn_cost=1000
hex_purchase_cost=1500
init_budget=10000
turn_budget=100
max_budget=20000
interest_pct=2
init_hp=100
max_turns=30
max_spawns=47
```

## Running Locally

### Prerequisites
- **Java 25**
- **Node.js & npm**

### 1. Start the Backend
```bash
cd backend
sh ./mvnw spring-boot:run
```
The backend starts on `http://localhost:8080`.

### 2. Start the Frontend
```bash
cd frontend
npm install
npm start
```
The frontend starts on `http://localhost:3000` and connects to `http://localhost:8080` by default.

## Environment Variables

### Backend
| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `8080` | Server port |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:3000` | Comma-separated allowed frontend origins |

### Frontend
| Variable | Default | Description |
| --- | --- | --- |
| `REACT_APP_API_URL` | `http://localhost:8080` | Backend base URL (used for `/api` and `/ws`) |

## Deployment (Render + Vercel)

1. **Backend on Render (Docker):**
   - Create a **Web Service** connected to this repository.
   - Set **Root Directory** to `backend` and **Runtime** to **Docker** (uses `backend/Dockerfile` with Java 25).
   - Keep **1 instance** (game and lobby state are stored in memory).
2. **Frontend on Vercel:**
   - Import this repository and set **Root Directory** to `frontend`.
   - Set environment variable `REACT_APP_API_URL` to your Render backend URL (without a trailing slash).
3. **Update Backend CORS:**
   - Set `CORS_ALLOWED_ORIGINS` in Render to your Vercel URL and redeploy/restart the backend.
