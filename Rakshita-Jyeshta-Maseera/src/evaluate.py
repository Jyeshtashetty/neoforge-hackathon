from __future__ import annotations

import json
from pathlib import Path

import pandas as pd

from src.baselines import FullHistoryStudyBuddy, NaiveVectorStudyBuddy
from src.comparisons import LyzrStudyBuddy, Mem0StudyBuddy
from src.dataset import DATA_DIR, USER_ID
from src.llm import GeminiClient
from src.memory_agent import StructuredMemoryStudyBuddy
from src.models import ChatSession, EvalCategory, EvalQuestion, EvalResult

RESULTS_DIR = Path(__file__).resolve().parent.parent / "results"


def load_data() -> tuple[list[ChatSession], list[EvalQuestion]]:
    sessions_raw = json.loads((DATA_DIR / "learner_sessions.json").read_text(encoding="utf-8"))
    eval_raw = json.loads((DATA_DIR / "eval_questions.json").read_text(encoding="utf-8"))
    return (
        [ChatSession.model_validate(s) for s in sessions_raw],
        [EvalQuestion.model_validate(q) for q in eval_raw],
    )


def score_answer(q: EvalQuestion, answer: str) -> tuple[bool, float, str]:
    ans_lower = answer.lower()

    for bad in q.forbidden_keywords:
        if bad.lower() in ans_lower:
            return False, 0.0, f"Matched forbidden phrase: '{bad}'"

    if q.category == EvalCategory.ABSTENTION:
        matched = any(kw.lower() in ans_lower for kw in q.expected_keywords)
        return matched, (1.0 if matched else 0.0), "Abstention check"

    if not q.expected_keywords:
        return True, 1.0, "No keywords specified"

    hits = sum(1 for kw in q.expected_keywords if kw.lower() in ans_lower)
    ratio = hits / len(q.expected_keywords)
    passed = hits >= max(1, (len(q.expected_keywords) + 1) // 2)
    return passed, round(ratio, 2), f"Matched {hits}/{len(q.expected_keywords)} keywords"


def run_benchmark(
    include_mem0: bool = True,
    include_lyzr: bool = False,
) -> tuple[list[EvalResult], pd.DataFrame]:
    llm = GeminiClient()
    sessions, questions = load_data()

    systems: list[tuple[str, object]] = []

    full_hist = FullHistoryStudyBuddy(llm, sessions)
    systems.append((full_hist.name, full_hist))

    print("Loading Naive Vector...", flush=True)
    naive_vec = NaiveVectorStudyBuddy(llm)
    if naive_vec.client.count(naive_vec.collection_name).count == 0:
        print("Ingesting Naive Vector...", flush=True)
        naive_vec.ingest_sessions(sessions, reset=True)
    systems.append((naive_vec.name, naive_vec))

    print("Loading Custom Structured Memory + Graph...", flush=True)
    structured = StructuredMemoryStudyBuddy(llm, use_topic_graph=True)
    if structured.client.count(structured.collection_name).count == 0:
        print("Ingesting Custom Structured Memory + Graph...", flush=True)
        structured.ingest_sessions(sessions, reset=True)
    systems.append((structured.name, structured))

    if include_mem0:
        try:
            print("Ingesting Mem0...", flush=True)
            mem0_sys = Mem0StudyBuddy(llm)
            mem0_sys.ingest_sessions(sessions)
            systems.append((mem0_sys.name, mem0_sys))
        except Exception as exc:
            print(f"[WARN] Skipping Mem0 due to error: {exc}", flush=True)

    if include_lyzr and LyzrStudyBuddy.is_configured():
        try:
            print("Ingesting Lyzr Agent Studio...", flush=True)
            lyzr_sys = LyzrStudyBuddy()
            lyzr_sys.ingest_sessions(sessions)
            systems.append((lyzr_sys.name, lyzr_sys))
        except Exception as exc:
            print(f"[WARN] Skipping Lyzr due to error: {exc}", flush=True)

    all_results: list[EvalResult] = []
    for sys_name, sys_obj in systems:
        print(f"\nEvaluating: {sys_name} ...")
        for q in questions:
            print(f"  -> {q.question_id}", flush=True)
            resp, _ = sys_obj.answer(USER_ID, q.question)
            passed, score, notes = score_answer(q, resp.text)
            all_results.append(
                EvalResult(
                    system_name=sys_name,
                    question_id=q.question_id,
                    category=q.category,
                    question=q.question,
                    answer=resp.text,
                    passed=passed,
                    score=score,
                    prompt_tokens=resp.prompt_tokens,
                    completion_tokens=resp.completion_tokens,
                    total_tokens=resp.total_tokens,
                    latency_ms=round(resp.latency_ms, 1),
                    notes=notes,
                )
            )

    df = pd.DataFrame([r.model_dump() for r in all_results])
    summary = (
        df.groupby("system_name")
        .agg(
            pass_rate=("passed", lambda s: round(s.mean() * 100, 1)),
            avg_tokens=("total_tokens", lambda s: round(s.mean(), 1)),
            avg_latency_ms=("latency_ms", lambda s: round(s.mean(), 1)),
        )
        .reset_index()
    )

    RESULTS_DIR.mkdir(parents=True, exist_ok=True)
    (RESULTS_DIR / "eval_report.json").write_text(
        json.dumps([r.model_dump() for r in all_results], indent=2),
        encoding="utf-8",
    )
    (RESULTS_DIR / "eval_summary.md").write_text(
        summary.to_markdown(index=False),
        encoding="utf-8",
    )
    return all_results, summary


if __name__ == "__main__":
    _, summary_df = run_benchmark(include_mem0=True, include_lyzr=LyzrStudyBuddy.is_configured())
    print("\n=== BENCHMARK SUMMARY ===")
    print(summary_df.to_markdown(index=False))
