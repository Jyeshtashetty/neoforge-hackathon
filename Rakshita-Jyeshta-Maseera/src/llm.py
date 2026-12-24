from __future__ import annotations

import os
import time
from pathlib import Path
from typing import Type, TypeVar

from dotenv import load_dotenv
from google import genai
from google.genai import types
from pydantic import BaseModel

_ENV_PATH = Path(__file__).resolve().parent.parent / ".env"
if _ENV_PATH.exists():
    load_dotenv(dotenv_path=_ENV_PATH)

T = TypeVar("T", bound=BaseModel)


class LLMResponse(BaseModel):
    text: str
    prompt_tokens: int
    completion_tokens: int
    total_tokens: int
    latency_ms: float


class GeminiClient:
    """Thin wrapper around google-genai that tracks token usage and latency."""

    def __init__(
        self,
        api_key: str | None = None,
        model: str | None = None,
    ) -> None:
        self.api_key = api_key or os.getenv("GEMINI_API_KEY", "")
        self.model = model or os.getenv("GEMINI_MODEL", "gemini-3.1-flash-lite")
        if not self.api_key or self.api_key == "your_gemini_api_key_here":
            raise ValueError(
                "GEMINI_API_KEY is not set. Copy .env.example to .env and add your Gemini API key."
            )
        self._client = genai.Client(
            api_key=self.api_key,
            http_options=types.HttpOptions(timeout=30_000),
        )

    FALLBACK_MODELS = [
        "gemini-3.5-flash-lite",
        "gemini-3.1-flash-lite",
        "gemini-3.5-flash",
        "gemini-2.5-flash-lite",
    ]

    def _call_with_retry(self, fn_for_model, max_attempts: int = 2):
        models_to_try = [self.model] + [m for m in self.FALLBACK_MODELS if m != self.model]
        last_exc = None
        for model_name in models_to_try:
            delay = 1.0
            for attempt in range(1, max_attempts + 1):
                try:
                    res = fn_for_model(model_name)
                    if model_name != self.model:
                        self.model = model_name  # stick to the healthy model
                    return res
                except Exception as exc:
                    last_exc = exc
                    msg = str(exc)
                    is_transient = any(
                        code in msg
                        for code in ("503", "504", "429", "UNAVAILABLE", "DEADLINE_EXCEEDED", "RESOURCE_EXHAUSTED", "404", "NOT_FOUND")
                    )
                    if not is_transient:
                        raise
                    if "404" in msg or "NOT_FOUND" in msg:
                        break
                    if attempt < max_attempts:
                        time.sleep(delay)
                        delay = min(delay * 2, 4.0)
        raise last_exc

    def generate_text(
        self,
        prompt: str,
        system_instruction: str | None = None,
        temperature: float = 0.2,
    ) -> LLMResponse:
        t0 = time.perf_counter()
        config = types.GenerateContentConfig(
            temperature=temperature,
            system_instruction=system_instruction,
        )
        resp = self._call_with_retry(
            lambda m: self._client.models.generate_content(
                model=m,
                contents=prompt,
                config=config,
            )
        )
        latency_ms = (time.perf_counter() - t0) * 1000.0
        usage = resp.usage_metadata
        prompt_tokens = getattr(usage, "prompt_token_count", 0) or 0
        completion_tokens = getattr(usage, "candidates_token_count", 0) or 0
        total_tokens = getattr(usage, "total_token_count", 0) or (prompt_tokens + completion_tokens)
        return LLMResponse(
            text=(resp.text or "").strip(),
            prompt_tokens=prompt_tokens,
            completion_tokens=completion_tokens,
            total_tokens=total_tokens,
            latency_ms=latency_ms,
        )

    def generate_structured(
        self,
        prompt: str,
        schema: Type[T],
        system_instruction: str | None = None,
        temperature: float = 0.0,
    ) -> tuple[T, int]:
        config = types.GenerateContentConfig(
            temperature=temperature,
            system_instruction=system_instruction,
            response_mime_type="application/json",
            response_schema=schema,
        )
        resp = self._call_with_retry(
            lambda m: self._client.models.generate_content(
                model=m,
                contents=prompt,
                config=config,
            )
        )
        usage = resp.usage_metadata
        total_tokens = getattr(usage, "total_token_count", 0) or 0
        parsed = schema.model_validate_json(resp.text)
        return parsed, total_tokens
