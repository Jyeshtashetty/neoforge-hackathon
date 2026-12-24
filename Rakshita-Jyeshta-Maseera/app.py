from __future__ import annotations

import json
from pathlib import Path

import pandas as pd
import streamlit as st

from src.baselines import FullHistoryStudyBuddy, NaiveVectorStudyBuddy
from src.comparisons import LyzrStudyBuddy, Mem0StudyBuddy
from src.dataset import DATA_DIR, USER_ID, build_thirty_sessions
from src.evaluate import RESULTS_DIR, load_data, run_benchmark
from src.llm import GeminiClient
from src.memory_agent import StructuredMemoryStudyBuddy
from src.models import ChatMessage, ChatSession, MemoryCategory
from src.topic_graph import build_cs_topic_graph, normalize_topic, recommend_next_topics

st.set_page_config(page_title="Study Buddy — Agentic Memory", page_icon="🧠", layout="wide")
st.title("🧠 Study Buddy That Remembers Across Sessions")
st.caption("Case Study 5 | Gemini + Qdrant + Structured Fact Updates + Topic Prerequisite Graph + Mem0 / Lyzr")


@st.cache_resource
def get_llm() -> GeminiClient | None:
    try:
        return GeminiClient()
    except ValueError:
        return None


@st.cache_resource
def get_structured_agent(_llm: GeminiClient) -> StructuredMemoryStudyBuddy:
    return StructuredMemoryStudyBuddy(_llm, use_topic_graph=True)


@st.cache_resource
def get_naive_agent(_llm: GeminiClient) -> NaiveVectorStudyBuddy:
    return NaiveVectorStudyBuddy(_llm)


llm = get_llm()
if llm is None:
    st.error("`GEMINI_API_KEY` is not configured. Copy `.env.example` to `.env` and add your Gemini API key.")
    st.stop()

sessions, eval_questions = load_data() if (DATA_DIR / "learner_sessions.json").exists() else (build_thirty_sessions(), [])
structured_agent = get_structured_agent(llm)
naive_agent = get_naive_agent(llm)

with st.sidebar:
    st.header("⚙️ Setup & Ingestion")
    st.write(f"**Learner ID:** `{USER_ID}`")
    st.write(f"**Sessions Loaded:** {len(sessions)}")
    if st.button("🚀 Ingest 30 Sessions (Qdrant)", use_container_width=True):
        with st.spinner("Ingesting into Naive Vector & Structured Memory (Gemini + Qdrant)..."):
            naive_count = naive_agent.ingest_sessions(sessions, reset=True)
            audit = structured_agent.ingest_sessions(sessions, reset=True)
            st.success(f"Ingested {naive_count} raw messages & {len(audit)} fact-resolution actions!")

    st.divider()
    st.write("**Lyzr Status:**", "✅ Configured" if LyzrStudyBuddy.is_configured() else "⚠️ Add LYZR_API_KEY & LYZR_AGENT_ID in `.env`")


tab1, tab2, tab3, tab4 = st.tabs([
    "💬 Live Study Buddy",
    "🗂️ Memory Inspector & Updates",
    "🕸️ Topic Prerequisite Graph",
    "📊 Evaluation Benchmark",
])

with tab1:
    st.subheader("Compare Responses Across Memory Architectures")
    backend = st.selectbox(
        "Select Agent Architecture",
        [
            "Custom Structured Memory + Graph (Recommended)",
            "Full-History Baseline (All 30 Sessions)",
            "Naive Vector Baseline (All Raw Messages)",
            "Mem0 (Qdrant + Gemini)",
            "Lyzr Agent Studio",
        ],
    )
    sample_prompts = [
        "Am I still struggling with basic recursion?",
        "Recommend one 15-minute practice problem for me tonight and start helping me.",
        "What score did I get on my Operating Systems midterm?",
        "What is my current status with dynamic programming?",
    ]
    chosen_sample = st.selectbox("Quick demo prompts:", ["(custom)"] + sample_prompts)
    user_q = st.text_input(
        "Ask the Study Buddy:",
        value="" if chosen_sample == "(custom)" else chosen_sample,
        placeholder="e.g., Give me a practice problem in my weak area",
    )

    if st.button("Send", type="primary") and user_q.strip():
        with st.spinner(f"Running {backend}..."):
            if backend.startswith("Custom"):
                resp, ctx = structured_agent.answer(USER_ID, user_q)
            elif backend.startswith("Full-History"):
                resp, ctx = FullHistoryStudyBuddy(llm, sessions).answer(USER_ID, user_q)
            elif backend.startswith("Naive"):
                resp, ctx = naive_agent.answer(USER_ID, user_q)
            elif backend.startswith("Mem0"):
                m_agent = Mem0StudyBuddy(llm)
                resp, ctx = m_agent.answer(USER_ID, user_q)
            else:
                l_agent = LyzrStudyBuddy()
                resp, ctx = l_agent.answer(USER_ID, user_q)

        col_a, col_b = st.columns([2, 1])
        with col_a:
            st.markdown("### Assistant Response")
            st.write(resp.text)
        with col_b:
            st.markdown("### Telemetry")
            st.metric("Total Tokens", resp.total_tokens)
            st.metric("Latency (ms)", f"{resp.latency_ms:.0f}")
            with st.expander("Retrieved Context / Memories", expanded=True):
                for line in ctx:
                    st.markdown(line)

with tab2:
    st.subheader("Active vs. Superseded Memories (Knowledge Updates)")
    mems = structured_agent.list_memories(USER_ID, include_superseded=True)
    if not mems:
        st.info("No memories stored yet. Click **Ingest 30 Sessions** in the sidebar.")
    else:
        active_mems = [m for m in mems if m.status == "active"]
        superseded_mems = [m for m in mems if m.status == "superseded"]
        c1, c2 = st.columns(2)
        c1.metric("Active Facts", len(active_mems))
        c2.metric("Superseded (Updated) Facts", len(superseded_mems))

        df_mems = pd.DataFrame([m.model_dump() for m in mems])
        st.dataframe(
            df_mems[["fact_id", "status", "category", "topic", "fact", "source_session_id"]],
            use_container_width=True,
        )

        del_id = st.selectbox("Delete a memory by ID (user control):", [""] + [m.fact_id for m in mems])
        if st.button("Delete Selected Memory") and del_id:
            structured_agent.delete_memory(del_id)
            st.success(f"Deleted memory `{del_id}`.")
            st.rerun()

with tab3:
    st.subheader("CS Topic Prerequisite Graph (Stretch Goal)")
    mems = structured_agent.list_memories(USER_ID, include_superseded=False)
    mastered = {normalize_topic(m.topic) for m in mems if m.category == MemoryCategory.MASTERED}
    struggles = {normalize_topic(m.topic) for m in mems if m.category == MemoryCategory.STRUGGLE}
    recs = recommend_next_topics(mastered, struggles)

    st.write("**Mastered Topics:**", sorted(mastered) if mastered else "None yet")
    st.write("**Active Struggles:**", sorted(struggles) if struggles else "None yet")
    if recs:
        st.markdown("### Ranked Next Practice Topics (by Prerequisite Readiness)")
        st.dataframe(pd.DataFrame(recs), use_container_width=True)

    g = build_cs_topic_graph()
    dot_lines = ["digraph G {", '  rankdir=LR;']
    for node in g.nodes():
        color = "#4CAF50" if node in mastered else ("#FF7043" if node in struggles else "#90A4AE")
        dot_lines.append(f'  "{node}" [style=filled, fillcolor="{color}", fontcolor="white"];')
    for u, v in g.edges():
        dot_lines.append(f'  "{u}" -> "{v}";')
    dot_lines.append("}")
    st.graphviz_chart("\n".join(dot_lines))

with tab4:
    st.subheader("16-Question Evaluation Benchmark")
    if st.button("▶️ Run Full Benchmark Now", type="primary"):
        with st.spinner("Running 16 evaluation questions across all systems..."):
            _, summary_df = run_benchmark(
                include_mem0=True,
                include_lyzr=LyzrStudyBuddy.is_configured(),
            )
        st.success("Benchmark complete!")
        st.dataframe(summary_df, use_container_width=True)

    report_path = RESULTS_DIR / "eval_report.json"
    if report_path.exists():
        raw = json.loads(report_path.read_text(encoding="utf-8"))
        df_rep = pd.DataFrame(raw)
        summary = (
            df_rep.groupby("system_name")
            .agg(
                pass_rate_pct=("passed", lambda s: round(s.mean() * 100, 1)),
                avg_tokens=("total_tokens", lambda s: round(s.mean(), 1)),
                avg_latency_ms=("latency_ms", lambda s: round(s.mean(), 1)),
            )
            .reset_index()
        )
        st.markdown("### Latest Saved Summary")
        st.dataframe(summary, use_container_width=True)
        st.bar_chart(summary.set_index("system_name")[["pass_rate_pct"]])
        st.bar_chart(summary.set_index("system_name")[["avg_tokens"]])
        with st.expander("Detailed Per-Question Results"):
            st.dataframe(df_rep, use_container_width=True)
