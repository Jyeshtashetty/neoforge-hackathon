from __future__ import annotations

import json
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from src.baselines import FullHistoryStudyBuddy, NaiveVectorStudyBuddy
from src.comparisons import LyzrStudyBuddy
from src.dataset import DATA_DIR, USER_ID, build_thirty_sessions
from src.evaluate import RESULTS_DIR
from src.llm import GeminiClient
from src.memory_agent import StructuredMemoryStudyBuddy
from src.models import MemoryCategory
from src.topic_graph import build_cs_topic_graph, normalize_topic, recommend_next_topics

ROOT = Path(__file__).resolve().parent
STATIC_DIR = ROOT / "static"
STATIC_DIR.mkdir(exist_ok=True)

app = FastAPI(title="StudyBuddy — 3D Agentic Memory UI")
app.mount("/static", StaticFiles(directory=str(STATIC_DIR)), name="static")

_llm = GeminiClient()
_sessions = (
    [s for s in __import__("src.evaluate", fromlist=["load_data"]).load_data()[0]]
    if (DATA_DIR / "learner_sessions.json").exists()
    else build_thirty_sessions()
)
_structured = StructuredMemoryStudyBuddy(_llm, use_topic_graph=True)
_naive = NaiveVectorStudyBuddy(_llm)
_full = FullHistoryStudyBuddy(_llm, _sessions)


class ChatRequest(BaseModel):
    backend: str = "structured"
    question: str


@app.get("/")
def index():
    return FileResponse(str(STATIC_DIR / "index.html"))


@app.get("/api/memories")
def get_memories():
    mems = _structured.list_memories(USER_ID, include_superseded=True)
    return {
        "total": len(mems),
        "active": sum(1 for m in mems if m.status == "active"),
        "superseded": sum(1 for m in mems if m.status == "superseded"),
        "items": [m.model_dump() for m in mems],
    }


@app.delete("/api/memories/{fact_id}")
def delete_memory(fact_id: str):
    _structured.delete_memory(fact_id)
    return {"deleted": fact_id}


@app.get("/api/graph")
def get_graph():
    mems = _structured.list_memories(USER_ID, include_superseded=False)
    mastered = {normalize_topic(m.topic) for m in mems if m.category == MemoryCategory.MASTERED}
    struggles = {normalize_topic(m.topic) for m in mems if m.category == MemoryCategory.STRUGGLE}
    recs = recommend_next_topics(mastered, struggles)
    rec_map = {r["topic"]: r for r in recs}

    g = build_cs_topic_graph()
    nodes = []
    for n in g.nodes():
        status = "mastered" if n in mastered else ("struggle" if n in struggles else "foundation")
        nodes.append({
            "id": n,
            "label": n.replace("_", " ").title(),
            "status": status,
            "readiness": rec_map.get(n, {}).get("readiness", 1.0 if status == "mastered" else 0.0),
            "facts": [m.fact for m in mems if normalize_topic(m.topic) == n],
        })
    edges = [{"source": u, "target": v} for u, v in g.edges()]
    return {"nodes": nodes, "edges": edges, "recommendations": recs}


@app.get("/api/benchmark")
def get_benchmark():
    report_path = RESULTS_DIR / "eval_report.json"
    if not report_path.exists():
        return {"summary": [], "details": []}
    raw = json.loads(report_path.read_text(encoding="utf-8"))
    import pandas as pd

    df = pd.DataFrame(raw)
    summary = (
        df.groupby("system_name")
        .agg(
            pass_rate=("passed", lambda s: round(s.mean() * 100, 1)),
            avg_tokens=("total_tokens", lambda s: round(s.mean(), 1)),
            median_ms=("latency_ms", lambda s: round(s.median(), 1)),
        )
        .reset_index()
        .to_dict(orient="records")
    )
    return {"summary": summary, "details": raw}


@app.post("/api/chat")
def chat(req: ChatRequest):
    if not req.question.strip():
        raise HTTPException(status_code=400, detail="Question cannot be empty.")

    if req.backend == "structured":
        resp, ctx = _structured.answer(USER_ID, req.question)
    elif req.backend == "full_history":
        resp, ctx = _full.answer(USER_ID, req.question)
    elif req.backend == "naive":
        resp, ctx = _naive.answer(USER_ID, req.question)
    elif req.backend == "lyzr":
        if not LyzrStudyBuddy.is_configured():
            raise HTTPException(status_code=400, detail="Lyzr credentials not configured in .env.")
        resp, ctx = LyzrStudyBuddy().answer(USER_ID, req.question)
    else:
        raise HTTPException(status_code=400, detail=f"Unknown backend: {req.backend}")

    return {
        "answer": resp.text,
        "total_tokens": resp.total_tokens,
        "latency_ms": round(resp.latency_ms, 1),
        "context": ctx,
    }
