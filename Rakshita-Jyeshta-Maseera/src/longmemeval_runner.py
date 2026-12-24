from __future__ import annotations

import json
from pathlib import Path

import httpx

from src.llm import GeminiClient
from src.memory_agent import StructuredMemoryStudyBuddy
from src.models import ChatMessage, ChatSession

LONGMEMEVAL_URL = (
    "https://huggingface.co/datasets/xiaowu0162/longmemeval-cleaned/resolve/main/longmemeval_oracle.json"
)
CACHE_PATH = Path(__file__).resolve().parent.parent / "data" / "longmemeval" / "longmemeval_oracle.json"


def download_longmemeval_oracle() -> Path:
    CACHE_PATH.parent.mkdir(parents=True, exist_ok=True)
    if CACHE_PATH.exists():
        return CACHE_PATH
    print(f"Downloading LongMemEval oracle subset from {LONGMEMEVAL_URL} ...")
    with httpx.Client(timeout=120.0, follow_redirects=True) as client:
        r = client.get(LONGMEMEVAL_URL)
        r.raise_for_status()
        CACHE_PATH.write_bytes(r.content)
    return CACHE_PATH


def run_longmemeval_subset(num_questions: int = 5) -> list[dict]:
    """Run our StructuredMemoryStudyBuddy on a small subset of LongMemEval oracle conversations."""
    path = download_longmemeval_oracle()
    data = json.loads(path.read_text(encoding="utf-8"))[:num_questions]
    llm = GeminiClient()
    results: list[dict] = []

    for idx, item in enumerate(data):
        q_id = item.get("question_id", f"lme_{idx}")
        question = item["question"]
        expected = str(item["answer"])
        q_type = item.get("question_type", "unknown")
        sessions_raw = item.get("haystack_sessions", [])
        dates = item.get("haystack_dates", [])

        sessions: list[ChatSession] = []
        for s_idx, sess_msgs in enumerate(sessions_raw):
            ts = dates[s_idx] if s_idx < len(dates) else f"2026-01-{s_idx + 1:02d}"
            msgs = [
                ChatMessage(
                    role="user" if m.get("role") == "user" else "assistant",
                    content=m.get("content", ""),
                )
                for m in sess_msgs
                if m.get("content")
            ]
            sessions.append(
                ChatSession(
                    session_id=s_idx + 1,
                    user_id=f"lme_{q_id}",
                    timestamp=str(ts),
                    topic_tag=q_type,
                    messages=msgs,
                )
            )

        agent = StructuredMemoryStudyBuddy(
            llm=llm,
            qdrant_path=f".qdrant_data/lme_{q_id}",
            collection_name=f"lme_{q_id}",
            use_topic_graph=False,
        )
        agent.ingest_sessions(sessions, reset=True)
        resp, mems = agent.answer(f"lme_{q_id}", question)
        hit = expected.lower() in resp.text.lower()
        results.append(
            {
                "question_id": q_id,
                "question_type": q_type,
                "question": question,
                "expected": expected,
                "predicted": resp.text,
                "exact_substring_match": hit,
                "tokens": resp.total_tokens,
                "memories_used": len(mems),
            }
        )
        print(f"[{idx + 1}/{len(data)}] {q_id} ({q_type}) -> match={hit} | tokens={resp.total_tokens}")

    out_path = Path(__file__).resolve().parent.parent / "results" / "longmemeval_subset.json"
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(results, indent=2), encoding="utf-8")
    return results


if __name__ == "__main__":
    run_longmemeval_subset(num_questions=5)
