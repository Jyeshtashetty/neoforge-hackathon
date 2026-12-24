from __future__ import annotations

import uuid
from pathlib import Path

from fastembed import TextEmbedding
from qdrant_client import QdrantClient
from qdrant_client.models import Distance, FieldCondition, Filter, MatchValue, PointStruct

from src.llm import GeminiClient, LLMResponse
from src.models import ChatSession

STUDY_BUDDY_SYSTEM = """You are a helpful, encouraging CS Study Buddy.
Follow the learner's stated preferences (language, hint style, session length, goals).
If the user asks about something that was NEVER mentioned in their past sessions, honestly say you don't know / it wasn't mentioned rather than guessing."""


class FullHistoryStudyBuddy:
    """Baseline 1: Puts all 30 chat sessions directly into the prompt."""

    name = "Full-History Baseline"

    def __init__(self, llm: GeminiClient, sessions: list[ChatSession]) -> None:
        self.llm = llm
        self.sessions = sessions

    def _format_history(self, user_id: str) -> str:
        lines: list[str] = []
        for s in self.sessions:
            if s.user_id != user_id:
                continue
            lines.append(f"[Session {s.session_id} | {s.timestamp}]")
            for m in s.messages:
                lines.append(f"  {m.role}: {m.content}")
        return "\n".join(lines)

    def answer(self, user_id: str, question: str) -> tuple[LLMResponse, list[str]]:
        history_text = self._format_history(user_id)
        prompt = (
            f"Here is the learner's complete past chat history:\n\n"
            f"{history_text}\n\n"
            f"Learner's current question: {question}"
        )
        resp = self.llm.generate_text(prompt, system_instruction=STUDY_BUDDY_SYSTEM)
        return resp, ["<Full 30-session transcript stuffed into prompt>"]


class NaiveVectorStudyBuddy:
    """Baseline 2: Stores every single past message (including small talk) in Qdrant and retrieves top-k."""

    name = "Naive Vector (All Messages)"

    def __init__(
        self,
        llm: GeminiClient,
        qdrant_path: str | Path = ".qdrant_data/naive",
        collection_name: str = "naive_messages",
        embed_model: str = "BAAI/bge-small-en-v1.5",
    ) -> None:
        self.llm = llm
        self.collection_name = collection_name
        self.embedder = TextEmbedding(model_name=embed_model)
        self.client = QdrantClient(path=str(qdrant_path))
        self._ensure_collection()

    def _ensure_collection(self) -> None:
        if not self.client.collection_exists(self.collection_name):
            dim = len(next(self.embedder.embed(["dimension check"])))
            self.client.create_collection(
                collection_name=self.collection_name,
                vectors_config=Distance.COSINE and self._vec_params(dim),
            )

    @staticmethod
    def _vec_params(dim: int):
        from qdrant_client.models import VectorParams

        return VectorParams(size=dim, distance=Distance.COSINE)

    def ingest_sessions(self, sessions: list[ChatSession], reset: bool = True) -> int:
        if reset and self.client.collection_exists(self.collection_name):
            self.client.delete_collection(self.collection_name)
        self._ensure_collection()

        texts: list[str] = []
        payloads: list[dict] = []
        for s in sessions:
            for idx, m in enumerate(s.messages):
                texts.append(f"[{s.timestamp}] {m.role}: {m.content}")
                payloads.append(
                    {
                        "user_id": s.user_id,
                        "session_id": s.session_id,
                        "timestamp": s.timestamp,
                        "role": m.role,
                        "content": m.content,
                        "msg_idx": idx,
                    }
                )

        vectors = list(self.embedder.embed(texts))
        points = [
            PointStruct(id=str(uuid.uuid4()), vector=vec.tolist(), payload=payload)
            for vec, payload in zip(vectors, payloads)
        ]
        self.client.upsert(collection_name=self.collection_name, points=points)
        return len(points)

    def retrieve(self, user_id: str, query: str, top_k: int = 8) -> list[dict]:
        q_vec = next(self.embedder.embed([query])).tolist()
        res = self.client.query_points(
            collection_name=self.collection_name,
            query=q_vec,
            query_filter=Filter(
                must=[FieldCondition(key="user_id", match=MatchValue(value=user_id))]
            ),
            limit=top_k,
        )
        return [p.payload for p in res.points if p.payload]

    def answer(self, user_id: str, question: str, top_k: int = 8) -> tuple[LLMResponse, list[str]]:
        hits = self.retrieve(user_id, question, top_k=top_k)
        context_lines = [
            f"- [Session {h['session_id']} | {h['timestamp']}] {h['role']}: {h['content']}"
            for h in hits
        ]
        prompt = (
            "Retrieved past chat snippets for this learner:\n"
            + "\n".join(context_lines)
            + f"\n\nLearner's current question: {question}"
        )
        resp = self.llm.generate_text(prompt, system_instruction=STUDY_BUDDY_SYSTEM)
        return resp, context_lines
