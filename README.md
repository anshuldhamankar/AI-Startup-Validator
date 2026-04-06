# 🚀 AI Startup Idea Validator

An MVP that takes a startup idea, generates an AI-powered validation report, stores it in a database, and displays all ideas on a dashboard.

## Project Structure

```
/
├── client/          # React (Vite) frontend
└── server/          # FastAPI backend
```

---

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 18, React Router, Vite        |
| Backend  | FastAPI, Python 3.11+               |
| AI       | OpenRouter API (mistral-7b-instruct)|
| Database | Neon (PostgreSQL)                   |
| Deploy   | Vercel (frontend), Render (backend) |

---

## Local Setup

### Prerequisites
- Python 3.11+
- Node.js 18+
- A [Neon](https://neon.tech) PostgreSQL database
- An [OpenRouter](https://openrouter.ai) API key

---

### Backend Setup

```bash
cd server
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # Mac/Linux

pip install -r requirements.txt

# Create .env from example
copy .env.example .env
```

Edit `server/.env`:
```
DATABASE_URL=postgresql://user:password@host/dbname?sslmode=require
OPENROUTER_API_KEY=sk-or-...
```

Run the server:
```bash
python run.py
```

API available at `http://localhost:8000`

---

### Frontend Setup

```bash
cd client
npm install

# Create .env from example
copy .env.example .env
```

Edit `client/.env`:
```
VITE_API_URL=http://localhost:8000
```

Run the dev server:
```bash
npm run dev
```

Frontend available at `http://localhost:5173`

---

## API Endpoints

| Method | Endpoint       | Description                        |
|--------|----------------|------------------------------------|
| POST   | /ideas         | Submit idea + trigger AI analysis  |
| GET    | /ideas         | List all saved ideas               |
| GET    | /ideas/:id     | Get full analysis report by ID     |
| DELETE | /ideas/:id     | Delete an idea                     |

### POST /ideas — Request Body
```json
{
  "title": "AI meal planner for diabetics",
  "description": "An app that generates personalized meal plans..."
}
```

---

## AI Prompt Used

```
You are a startup analyst. Analyze the following startup idea and return a JSON object with exactly these keys:
- problem: string (2-3 sentence problem summary)
- customer: string (target customer persona)
- market: string (market overview and size estimate)
- competitors: string (comma-separated list of main competitors)
- tech_stack: string (suggested tech stack)
- risk_level: string (exactly one of: Low, Medium, High)
- profitability_score: integer (0-100)

Startup Idea Title: {title}
Description: {description}

Respond ONLY with valid JSON, no markdown, no explanation.
```

Model: `mistralai/mistral-7b-instruct` via OpenRouter

---

## Deployment

### Backend → Render
1. Push `server/` to GitHub
2. Create a new **Web Service** on [Render](https://render.com)
3. Set build command: `pip install -r requirements.txt`
4. Set start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Add environment variables: `DATABASE_URL`, `OPENROUTER_API_KEY`

### Frontend → Vercel
1. Push `client/` to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Set environment variable: `VITE_API_URL=https://your-render-backend.onrender.com`
4. Deploy

### Database → Neon
1. Create a free project at [neon.tech](https://neon.tech)
2. Copy the connection string to `DATABASE_URL`
3. Tables are auto-created on first server startup

---

## Features

- Submit startup ideas with title + description
- AI generates: Problem, Customer Persona, Market Overview, Competitors, Tech Stack, Risk Level (Low/Medium/High), Profitability Score (0–100)
- All ideas stored in PostgreSQL
- Dashboard with risk badge + profitability score
- Detail page with full formatted report
- Delete ideas from dashboard
