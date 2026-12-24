from __future__ import annotations

import os
import time
from pathlib import Path

import httpx

from src.baselines import STUDY_BUDDY_SYSTEM
from src.llm import GeminiClient, LLMResponse
from src.models import ChatSession


class Mem0StudyBuddy:
    """Comparison system using Mem0 backed by local Qdrant + Gemini."""

    name = "Mem0 (Qdrant + Gemini)"

    def __init__(
        self,
        llm: GeminiClient,
        qdrant_path: str | Path = ".qdrant_data/mem0",
    ) -> None:
        mem0_dir = Path(__file__).resolve().parent.parent / ".qdrant_data" / "mem0_meta"
        mem0_dir.mkdir(parents=True, exist_ok=True)
        os.environ.setdefault("MEM0_DIR", str(mem0_dir))
        from mem0 import Memory

        self.llm = llm
        api_key = llm.api_key
        config = {
            "vector_store": {
                "provider": "qdrant",
                "config": {
                    "collection_name": "mem0_study_buddy",
                    "path": str(qdrant_path),
                    "embedding_model_dims": 3072,
                },
            },
            "llm": {
                "provider": "gemini",
                "config": {
                    "model": llm.model,
                    "api_key": api_key,
                    "temperature": 0.1,
                },
            },
            "embedder": {
                "provider": "gemini",
                "config": {
                    "model": "models/gemini-embedding-001",
                    "api_key": api_key,
                },
            },
        }
        self.memory = Memory.from_config(config)

    def ingest_sessions(self, sessions: list[ChatSession]) -> int:
        added = 0
        for s in sessions:
            msgs = [{"role": m.role, "content": m.content} for m in s.messages]
            self.memory.add(
                msgs,
                user_id=s.user_id,
                metadata={"session_id": s.session_id, "timestamp": s.timestamp},
            )
            added += 1
        return added

    def answer(self, user_id: str, question: str, limit: int = 10) -> tuple[LLMResponse, list[str]]:
        res = self.memory.search(query=question, user_id=user_id, limit=limit)
        results = res.get("results", res) if isinstance(res, dict) else res
        mem_lines = [f"- {r.get('memory', str(r))}" for r in results]
        prompt = (
            "Mem0 retrieved memories for this learner:\n"
            + ("\n".join(mem_lines) if mem_lines else "(none)")
            + f"\n\nLearner's current question: {question}"
        )
        resp = self.llm.generate_text(prompt, system_instruction=STUDY_BUDDY_SYSTEM)
        return resp, mem_lines


class LyzrStudyBuddy:
    """Comparison system calling a Lyzr Agent Studio agent with session memory."""

    name = "Lyzr Agent Studio"

    def __init__(
        self,
        api_key: str | None = None,
        agent_id: str | None = None,
        base_url: str | None = None,
    ) -> None:
        self.api_key = api_key or os.getenv("LYZR_API_KEY", "")
        self.agent_id = agent_id or os.getenv("LYZR_AGENT_ID", "")
        self.base_url = (base_url or os.getenv("LYZR_BASE_URL", "https://agent-prod.studio.lyzr.ai")).rstrip("/")
        if not self.is_configured():
            raise ValueError("LYZR_API_KEY or LYZR_AGENT_ID is not set in .env.")

    @classmethod
    def is_configured(cls) -> bool:
        key = os.getenv("LYZR_API_KEY", "")
        aid = os.getenv("LYZR_AGENT_ID", "")
        return bool(key and aid and "your_" not in key and "your_" not in aid)

    def _chat(self, user_id: str, session_id: str, message: str) -> tuple[str, float]:
        t0 = time.perf_counter()
        url = f"{self.base_url}/v3/inference/chat/"
        headers = {
            "x-api-key": self.api_key,
            "Content-Type": "application/json",
        }
        payload = {
            "user_id": user_id,
            "agent_id": self.agent_id,
            "session_id": session_id,
            "message": message,
        }
        with httpx.Client(timeout=60.0) as client:
            r = client.post(url, headers=headers, json=payload)
            r.raise_for_status()
            data = r.json()
        latency_ms = (time.perf_counter() - t0) * 1000.0
        text = data.get("response") or data.get("message") or str(data)
        return text.strip(), latency_ms

    def ingest_sessions(self, sessions: list[ChatSession], batch_size: int = 10) -> int:
        # Batch sessions to conserve Lyzr API credits while seeding full session history
        for i in range(0, len(sessions), batch_size):
            batch = sessions[i : i + batch_size]
            chunks = []
            for s in batch:
                summary_msg = "\n".join(f"  {m.role}: {m.content}" for m in s.messages)
                chunks.append(f"[Session {s.session_id} | {s.timestamp}]\n{summary_msg}")
            self._chat(
                user_id=batch[0].user_id,
                session_id=f"{batch[0].user_id}_study_buddy",
                message=(
                    "Please store these past study sessions in your memory and update any changed skills/preferences:\n\n"
                    + "\n\n".join(chunks)
                    + "\n\nAcknowledge briefly."
                ),
            )
        return len(sessions)

    def answer(self, user_id: str, question: str) -> tuple[LLMResponse, list[str]]:
        text, latency_ms = self._chat(
            user_id=user_id,
            session_id=f"{user_id}_study_buddy",
            message=question,
        )
        # Lyzr API does not always return token counts; estimate ~4 chars/token if absent
        est_tokens = max(1, len(text) // 4)
        return (
            LLMResponse(
                text=text,
                prompt_tokens=0,
                completion_tokens=est_tokens,
                total_tokens=est_tokens,
                latency_ms=latency_ms,
            ),
            ["<Managed by Lyzr Agent Studio memory>"],
        )
