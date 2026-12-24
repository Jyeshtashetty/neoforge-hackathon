# StudyBuddy — Agentic-Memory AI Tutor That Remembers Across Sessions

**Team Members (Ordered by USN):**
* **K Rakshita Raju** — `1BM23AD031`
* **Jyeshta Shetty** — `1BM24AD0023`
* **Maseera Arafath** — `1BM24AD026`

## Overview
An optimised cross-session agentic-memory AI tutor built with **Google Gemini**, **Qdrant**, **FastEmbed**, **NetworkX**, **Lyzr Agent Studio**, and a **FastAPI + Three.js 3D Interactive Web UI**.

## Benchmark Results (16-Question Evaluation Suite)
| System Architecture | Pass Rate | Avg Tokens / Turn | Median Latency (ms) |
|:---|---:|---:|---:|
| **Custom Structured Memory + Graph** | **81.2%** | **733.8** | 1,258.9 |
| **Full-History Baseline** | **81.2%** | 2,508.8 | 1,833.6 |
| **Naive Vector (All Messages)** | 75.0% | 645.6 | 1,185.8 |
| **Lyzr Agent Studio** | 62.5% | 50.9 *(char-est.)* | 4,400.6 |

* **3.42x token reduction** vs. Full-History Baseline at matching accuracy (**81.2%**).
* **100% (4/4) abstention accuracy** on unseen facts.
* **46 extracted facts** (28 active, 18 superseded) across 30 sessions, filtering out 6 small-talk noise sessions.

## Quickstart
1. Copy `.env.example` to `.env` and add `GEMINI_API_KEY` (and optionally `LYZR_API_KEY` + `LYZR_AGENT_ID`).
2. Install dependencies:
   ```powershell
   uv venv .venv --python 3.12
   uv pip install -e .
   ```
3. Run the benchmark:
   ```powershell
   .venv\Scripts\python.exe -m src.evaluate
   ```
4. Launch the 3D Three.js Web UI:
   ```powershell
   .venv\Scripts\uvicorn.exe web_app:app --host 127.0.0.1 --port 8000
   ```
