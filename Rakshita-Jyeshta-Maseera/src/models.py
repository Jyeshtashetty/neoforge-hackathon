from __future__ import annotations

from datetime import datetime
from enum import Enum
from typing import Literal, Optional

from pydantic import BaseModel, Field


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str


class ChatSession(BaseModel):
    session_id: int
    user_id: str
    timestamp: str  # ISO-8601 date/time
    topic_tag: str
    is_noise: bool = False
    messages: list[ChatMessage]


class MemoryCategory(str, Enum):
    STRUGGLE = "struggle"
    MASTERED = "mastered"
    PREFERENCE = "preference"
    GOAL = "goal"
    BACKGROUND = "background"


class MemoryFact(BaseModel):
    fact_id: str
    user_id: str
    fact: str
    topic: str
    category: MemoryCategory
    status: Literal["active", "superseded"] = "active"
    created_at: str
    updated_at: str
    source_session_id: int


class MemoryAction(BaseModel):
    action: Literal["ADD", "UPDATE", "IGNORE"]
    fact: str
    topic: str
    category: MemoryCategory
    target_fact_id: Optional[str] = None
    reason: str = ""


class EvalCategory(str, Enum):
    RECALL = "recall"
    KNOWLEDGE_UPDATE = "knowledge_update"
    ABSTENTION = "abstention"
    PRACTICE_RECOMMENDATION = "practice_recommendation"


class EvalQuestion(BaseModel):
    question_id: str
    user_id: str
    category: EvalCategory
    question: str
    expected_keywords: list[str] = Field(default_factory=list)
    forbidden_keywords: list[str] = Field(default_factory=list)
    ground_truth: str


class EvalResult(BaseModel):
    system_name: str
    question_id: str
    category: EvalCategory
    question: str
    answer: str
    passed: bool
    score: float
    prompt_tokens: int
    completion_tokens: int
    total_tokens: int
    latency_ms: float
    notes: str = ""
