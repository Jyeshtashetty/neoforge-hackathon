from __future__ import annotations

import uuid
from pathlib import Path

from fastembed import TextEmbedding
from pydantic import BaseModel, Field
from qdrant_client import QdrantClient
from qdrant_client.models import (
    Distance,
    FieldCondition,
    Filter,
    MatchValue,
    PointStruct,
    VectorParams,
)

from src.llm import GeminiClient, LLMResponse
from src.models import ChatSession, MemoryAction, MemoryCategory, MemoryFact
from src.topic_graph import normalize_topic, recommend_next_topics

EXTRACTION_SYSTEM = """You are a memory extraction module for a CS Study Buddy.
Extract ONLY durable, useful facts about the learner (struggles, mastered topics, learning preferences, goals, background).
IGNORE small talk, greetings, coffee/weather/pizza/theme chatter, and generic syntax questions unless they reveal a real preference or skill level.
Return an empty list if the session has no durable learner facts."""

CONFLICT_SYSTEM = """You manage a learner's long-term memory store.
Given a NEW candidate fact and EXISTING active facts for this learner, decide:
- ADD: It's a genuinely new fact not already covered.
- UPDATE: It supersedes/contradicts/updates an existing fact (e.g. learner used to struggle with recursion, now they get recursion; or their goal changed; or 1D DP is now mastered while 2D DP remains a struggle). You MUST provide target_fact_id of the existing fact being superseded.
- IGNORE: It is redundant or already accurately captured.
Always preserve nuance (e.g. if 1D DP is mastered but 2D DP is still hard, make the updated fact state that clearly)."""

ANSWER_SYSTEM = """You are a personalized CS Study Buddy.
Use ONLY the learner's active memory profile and topic readiness below to tailor your response.
- Respect preferences (language, 1-line hint first, short 15-min drills, etc.).
- NEVER claim the learner still struggles with a topic marked as MASTERED.
- If the learner asks about something NOT in their memory profile (e.g. GPA, midterm score, favorite database, C++/Rust), honestly say you don't know because it was never mentioned."""


class ExtractedFactList(BaseModel):
    facts: list[ExtractedFact] = Field(default_factory=list)


class ExtractedFact(BaseModel):
    fact: str
    topic: str
    category: MemoryCategory


ExtractedFactList.model_rebuild()


class StructuredMemoryStudyBuddy:
    """Custom Study Buddy with Fact Extraction, ADD/UPDATE/IGNORE Conflict Resolution, Qdrant, and Topic Graph."""

    name = "Custom Structured Memory + Graph"

    def __init__(
        self,
        llm: GeminiClient,
        qdrant_path: str | Path = ".qdrant_data/structured",
        collection_name: str = "structured_facts",
        embed_model: str = "BAAI/bge-small-en-v1.5",
        use_topic_graph: bool = True,
    ) -> None:
        self.llm = llm
        self.collection_name = collection_name
        self.use_topic_graph = use_topic_graph
        self.embedder = TextEmbedding(model_name=embed_model)
        self.client = QdrantClient(path=str(qdrant_path))
        self._ensure_collection()

    def _ensure_collection(self) -> None:
        if not self.client.collection_exists(self.collection_name):
            dim = len(next(self.embedder.embed(["dimension check"])))
            self.client.create_collection(
                collection_name=self.collection_name,
                vectors_config=VectorParams(size=dim, distance=Distance.COSINE),
            )

    def reset_store(self) -> None:
        if self.client.collection_exists(self.collection_name):
            self.client.delete_collection(self.collection_name)
        self._ensure_collection()

    def extract_facts(self, session: ChatSession) -> list[ExtractedFact]:
        transcript = "\n".join(f"{m.role}: {m.content}" for m in session.messages)
        prompt = (
            f"Session {session.session_id} ({session.timestamp}):\n"
            f"{transcript}\n\n"
            "Extract durable facts about this learner."
        )
        parsed, _ = self.llm.generate_structured(
            prompt=prompt,
            schema=ExtractedFactList,
            system_instruction=EXTRACTION_SYSTEM,
        )
        return parsed.facts

    def _search_active_facts(self, user_id: str, query: str, limit: int = 8) -> list[MemoryFact]:
        q_vec = next(self.embedder.embed([query])).tolist()
        res = self.client.query_points(
            collection_name=self.collection_name,
            query=q_vec,
            query_filter=Filter(
                must=[
                    FieldCondition(key="user_id", match=MatchValue(value=user_id)),
                    FieldCondition(key="status", match=MatchValue(value="active")),
                ]
            ),
            limit=limit,
        )
        return [MemoryFact.model_validate(p.payload) for p in res.points if p.payload]

    def resolve_and_store(
        self,
        user_id: str,
        candidate: ExtractedFact,
        timestamp: str,
        session_id: int,
    ) -> MemoryAction:
        existing = self._search_active_facts(user_id, f"{candidate.topic}: {candidate.fact}", limit=6)
        if not existing:
            decision = MemoryAction(
                action="ADD",
                fact=candidate.fact,
                topic=candidate.topic,
                category=candidate.category,
                reason="First fact for user; added directly.",
            )
        else:
            existing_str = "\n".join(
                f"- id={f.fact_id} | category={f.category.value} | topic={f.topic} | fact={f.fact}"
                for f in existing
            )
            prompt = (
                f"NEW CANDIDATE FACT:\n"
                f"- category: {candidate.category.value}\n"
                f"- topic: {candidate.topic}\n"
                f"- fact: {candidate.fact}\n\n"
                f"EXISTING ACTIVE FACTS FOR USER:\n{existing_str}\n\n"
                "Decide whether to ADD, UPDATE, or IGNORE."
            )
            decision, _ = self.llm.generate_structured(
                prompt=prompt,
                schema=MemoryAction,
                system_instruction=CONFLICT_SYSTEM,
            )

        if decision.action == "IGNORE":
            return decision

        if decision.action == "UPDATE" and decision.target_fact_id:
            self._mark_superseded(decision.target_fact_id, timestamp)

        fact_id = str(uuid.uuid4())[:12]
        mem = MemoryFact(
            fact_id=fact_id,
            user_id=user_id,
            fact=decision.fact or candidate.fact,
            topic=normalize_topic(decision.topic or candidate.topic),
            category=decision.category or candidate.category,
            status="active",
            created_at=timestamp,
            updated_at=timestamp,
            source_session_id=session_id,
        )
        vec = next(self.embedder.embed([f"{mem.category.value} {mem.topic}: {mem.fact}"])).tolist()
        self.client.upsert(
            collection_name=self.collection_name,
            points=[PointStruct(id=str(uuid.uuid5(uuid.NAMESPACE_DNS, fact_id)), vector=vec, payload=mem.model_dump())],
        )
        return decision

    def _mark_superseded(self, fact_id: str, timestamp: str) -> None:
        point_uuid = str(uuid.uuid5(uuid.NAMESPACE_DNS, fact_id))
        self.client.set_payload(
            collection_name=self.collection_name,
            payload={"status": "superseded", "updated_at": timestamp},
            points=[point_uuid],
        )

    def ingest_sessions(self, sessions: list[ChatSession], reset: bool = True) -> list[dict]:
        if reset:
            self.reset_store()
        audit_log: list[dict] = []
        for s in sessions:
            print(f"  [Structured] Session {s.session_id}/{len(sessions)} ({s.topic_tag})", flush=True)
            extracted = self.extract_facts(s)
            for cand in extracted:
                action = self.resolve_and_store(
                    user_id=s.user_id,
                    candidate=cand,
                    timestamp=s.timestamp,
                    session_id=s.session_id,
                )
                audit_log.append(
                    {
                        "session_id": s.session_id,
                        "action": action.action,
                        "topic": action.topic,
                        "fact": action.fact,
                        "target_fact_id": action.target_fact_id,
                        "reason": action.reason,
                    }
                )
        return audit_log

    def list_memories(self, user_id: str, include_superseded: bool = True) -> list[MemoryFact]:
        must_conds = [FieldCondition(key="user_id", match=MatchValue(value=user_id))]
        if not include_superseded:
            must_conds.append(FieldCondition(key="status", match=MatchValue(value="active")))
        points, _ = self.client.scroll(
            collection_name=self.collection_name,
            scroll_filter=Filter(must=must_conds),
            limit=500,
            with_payload=True,
        )
        facts = [MemoryFact.model_validate(p.payload) for p in points if p.payload]
        facts.sort(key=lambda f: (f.status != "active", f.source_session_id))
        return facts

    def delete_memory(self, fact_id: str) -> None:
        point_uuid = str(uuid.uuid5(uuid.NAMESPACE_DNS, fact_id))
        self.client.delete(collection_name=self.collection_name, points_selector=[point_uuid])

    def answer(self, user_id: str, question: str) -> tuple[LLMResponse, list[str]]:
        # Retrieve top relevant active memories + always include active preferences/goals
        relevant = self._search_active_facts(user_id, question, limit=10)
        all_active = self.list_memories(user_id, include_superseded=False)

        seen_ids = {f.fact_id for f in relevant}
        for f in all_active:
            if f.category in (MemoryCategory.PREFERENCE, MemoryCategory.GOAL) and f.fact_id not in seen_ids:
                relevant.append(f)
                seen_ids.add(f.fact_id)

        memory_lines = [
            f"- [{f.category.value.upper()} | {f.topic} | session {f.source_session_id}] {f.fact}"
            for f in relevant
        ]

        graph_context = ""
        if self.use_topic_graph:
            mastered = {normalize_topic(f.topic) for f in all_active if f.category == MemoryCategory.MASTERED}
            struggles = {normalize_topic(f.topic) for f in all_active if f.category == MemoryCategory.STRUGGLE}
            recs = recommend_next_topics(mastered, struggles)
            if recs:
                top_recs = recs[:3]
                graph_lines = [
                    f"- {r['topic']} (readiness={r['readiness']}, mastered_prereqs={r['mastered_prereqs']}, missing={r['missing_prereqs']})"
                    for r in top_recs
                ]
                graph_context = "\n\nTopic Prerequisite Readiness (highest first):\n" + "\n".join(graph_lines)

        prompt = (
            "Active learner memory profile:\n"
            + ("\n".join(memory_lines) if memory_lines else "(no memories found)")
            + graph_context
            + f"\n\nLearner's current question: {question}"
        )
        resp = self.llm.generate_text(prompt, system_instruction=ANSWER_SYSTEM)
        return resp, memory_lines
