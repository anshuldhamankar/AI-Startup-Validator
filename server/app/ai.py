import requests
import json
import os
from dotenv import load_dotenv

load_dotenv()

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")

def analyze_idea(title: str, description: str) -> dict:
    prompt = f"""You are a startup analyst. Analyze the following startup idea and return a JSON object with exactly these keys:
- problem: string (2-3 sentence problem summary)
- customer: string (target customer persona)
- market: string (market overview and size estimate)
- competitors: string (comma-separated list of main competitors)
- tech_stack: string (suggested tech stack)
- risk_level: string (exactly one of: Low, Medium, High)
- profitability_score: integer (0-100)

Startup Idea Title: {title}
Description: {description}

Respond ONLY with valid JSON, no markdown, no explanation."""

    models = [
        "meta-llama/llama-3.3-70b-instruct:free",
        "google/gemma-3-27b-it:free",
        "google/gemma-3-12b-it:free",
        "nousresearch/hermes-3-llama-3.1-405b:free",
        "meta-llama/llama-3.2-3b-instruct:free",
    ]

    last_error = None
    for model in models:
        response = requests.post(
            "https://openrouter.ai/api/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {OPENROUTER_API_KEY}",
                "Content-Type": "application/json",
            },
            json={"model": model, "messages": [{"role": "user", "content": prompt}]},
            timeout=60,
        )
        if response.status_code == 200:
            content = response.json()["choices"][0]["message"]["content"].strip()
            # remove markdown code fences if present
            if content.startswith("```"):
                content = content.split("\n", 1)[1]
            if content.endswith("```"):
                content = content.rsplit("```", 1)[0]
            content = content.strip()
            return json.loads(content)
        last_error = f"{model} -> {response.status_code}: {response.text}"

    raise Exception(f"All models failed. Last error: {last_error}")
