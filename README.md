# Siddharth Jha — AI Portfolio & "Ask My AI" Chatbot

A modern, animated personal portfolio website with a built-in **Ask My AI** recruiter chatbot. Visitors and recruiters can explore projects, experience, education, and skills, or ask questions by **typing or speaking** with live SSE-streamed answers grounded strictly in portfolio data.

---

## Tech Stack

| Layer | Stack | Deployment |
|---|---|---|
| **Frontend** | React 18, Vite, Tailwind CSS, Framer Motion, Lenis, React Markdown, Web Speech & Web Audio APIs | Vercel |
| **Backend** | FastAPI, Uvicorn, Groq (`llama-3.3-70b-versatile`), Pydantic v2, SlowAPI | Render |
| **Database** | None — static portfolio content + cached Markdown knowledge base (`backend/data/*.md`) | — |

---

## Project Structure

```text
ai-portfolio/
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── resume.pdf
│   ├── src/
│   │   ├── assets/                 # Portrait & project images
│   │   ├── components/
│   │   │   ├── chat/               # ChatSection, ChatWindow, ChatInput, MessageBubble, VoiceOrb, SuggestedQuestions
│   │   │   ├── layout/             # Navbar, Footer, Preloader, ScrollProgress
│   │   │   ├── sections/           # Hero, TechStack, About, Projects, Experience, Education, Skills, Achievements, Contact
│   │   │   └── ui/                 # Button, Counter, CustomCursor, Marquee, Pill, Reveal
│   │   ├── data/portfolio.js       # Central portfolio content
│   │   ├── hooks/                  # useChatStream, useSpeechToText, useTextToSpeech, useAudioLevel, useLenis
│   │   ├── services/api.js         # Backend API endpoint helpers
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── backend/
│   ├── app/
│   │   ├── routers/                # /health and /api/chat (SSE)
│   │   ├── services/               # Groq streaming client + system prompt builder
│   │   ├── config.py               # Pydantic settings
│   │   ├── main.py                 # FastAPI app, CORS, rate limiter
│   │   └── schemas.py              # Request validation models
│   ├── data/                       # Grounded portfolio knowledge (*.md)
│   ├── tests/                      # Pytest API tests
│   ├── .env.example
│   └── requirements.txt
├── .gitignore
└── README.md
```

---

## Local Setup

### 1. Backend (FastAPI + Groq)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
# Add your GROQ_API_KEY inside backend/.env
uvicorn app.main:app --reload --port 8000
```

Test the health endpoint:
```powershell
curl http://localhost:8000/health
```

Run backend tests:
```powershell
cd backend
pytest
```

### 2. Frontend (React + Vite)

```powershell
cd frontend
npm install
copy .env.example .env
npm run dev
```

Open `http://localhost:5173`.

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Returns `{"status": "ok"}` for uptime checks |
| `POST` | `/api/chat` | Streams `text/event-stream` (`data: {"token": "..."}` / `data: {"done": true}`) using up to the last 10 messages |

---

## Deployment

- **Backend (Render)**: Root directory `backend`, build `pip install -r requirements.txt`, start `uvicorn app.main:app --host 0.0.0.0 --port $PORT`. Set `GROQ_API_KEY` and `ALLOWED_ORIGINS` (including your Vercel URL).
- **Frontend (Vercel)**: Root directory `frontend`, framework preset `Vite`, set `VITE_API_URL` to your deployed Render URL.
