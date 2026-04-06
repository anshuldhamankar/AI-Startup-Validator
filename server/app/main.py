from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from app.database import get_connection, init_db
from app.ai import analyze_idea

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # replace * with your Vercel URL in production
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup():
    init_db()

class IdeaInput(BaseModel):
    title: str
    description: str

def row_to_dict(row):
    keys = ["id", "title", "description", "problem", "customer", "market",
            "competitors", "tech_stack", "risk_level", "profitability_score", "created_at"]
    return {k: (v.isoformat() if hasattr(v, "isoformat") else v) for k, v in zip(keys, row)}

@app.post("/ideas", status_code=201)
def create_idea(idea: IdeaInput):
    try:
        analysis = analyze_idea(idea.title, idea.description)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"AI analysis failed: {str(e)}")
    if not analysis.get("problem"):
        raise HTTPException(status_code=500, detail=f"AI returned invalid data: {analysis}")
    conn = get_connection()
    cur = conn.cursor()
    cur.execute(
        """INSERT INTO ideas (title, description, problem, customer, market, competitors,
           tech_stack, risk_level, profitability_score)
           VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s) RETURNING *""",
        (idea.title, idea.description, analysis.get("problem"), analysis.get("customer"),
         analysis.get("market"), analysis.get("competitors"), analysis.get("tech_stack"),
         analysis.get("risk_level"), analysis.get("profitability_score"))
    )
    row = cur.fetchone()
    conn.commit()
    cur.close()
    conn.close()
    return row_to_dict(row)

@app.get("/ideas")
def list_ideas():
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("SELECT * FROM ideas ORDER BY created_at DESC")
    rows = cur.fetchall()
    cur.close()
    conn.close()
    return [row_to_dict(r) for r in rows]

@app.get("/ideas/{idea_id}")
def get_idea(idea_id: int):
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("SELECT * FROM ideas WHERE id = %s", (idea_id,))
    row = cur.fetchone()
    cur.close()
    conn.close()
    if not row:
        raise HTTPException(status_code=404, detail="Idea not found")
    return row_to_dict(row)

@app.delete("/ideas/{idea_id}", status_code=204)
def delete_idea(idea_id: int):
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("DELETE FROM ideas WHERE id = %s", (idea_id,))
    conn.commit()
    cur.close()
    conn.close()
